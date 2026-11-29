import { Prisma, type PrismaClient } from '../generated/prisma/client.js';
import { activeOffer, offerCancelledSlot } from './waitlist.repository.js';
import { slotUnavailable } from '../utils/appointment-errors.js';
import type { AppointmentStatus } from '../generated/prisma/enums.js';
import {
  createAvailabilityReader,
  type AvailabilityReader,
} from './availability.repository.js';
import type { AppointmentListQuery } from '../schemas/appointment.schema.js';
const select = {
  id: true,
  customerId: true,
  businessId: true,
  employeeId: true,
  serviceId: true,
  startTime: true,
  endTime: true,
  status: true,
  notes: true,
  priceAtBooking: true,
  createdAt: true,
  updatedAt: true,
  customer: { select: { id: true, firstName: true, lastName: true } },
  employee: { select: { id: true, firstName: true, lastName: true } },
  service: {
    select: { id: true, name: true, price: true, durationMinutes: true },
  },
  business: { select: { id: true, name: true, timeZone: true, ownerId: true } },
} satisfies Prisma.AppointmentSelect;
export type AppointmentRecord = Prisma.AppointmentGetPayload<{
  select: typeof select;
}>;
type NewAppointment = Pick<
  Prisma.AppointmentUncheckedCreateInput,
  | 'customerId'
  | 'businessId'
  | 'employeeId'
  | 'serviceId'
  | 'startTime'
  | 'endTime'
  | 'priceAtBooking'
  | 'notes'
>;
export class AppointmentRepository {
  constructor(private readonly db: PrismaClient) {}
  withCreationLock<T>(
    businessId: string,
    action: (context: {
      availability: AvailabilityReader;
      availabilityForOffer(offerId: string): AvailabilityReader;
      tx: Prisma.TransactionClient;
      create(
        data: NewAppointment,
        exceptOfferId?: string,
      ): Promise<AppointmentRecord>;
    }) => Promise<T>,
  ): Promise<T> {
    return this.db.$transaction(
      async (tx) => {
        // Shared with schedule, employee and service writers; use READ COMMITTED after acquiring lock.
        await tx.$queryRaw`SELECT id FROM "Business" WHERE id = ${businessId}::uuid FOR UPDATE`;
        return action({
          tx,
          availability: createAvailabilityReader(tx),
          availabilityForOffer: (offerId) =>
            createAvailabilityReader(tx, offerId),
          create: async (data, exceptOfferId) => {
            if (
              await activeOffer(
                tx,
                {
                  employeeId: data.employeeId,
                  startTime: new Date(data.startTime),
                  endTime: new Date(data.endTime),
                },
                undefined,
                exceptOfferId,
              )
            )
              throw slotUnavailable();
            return tx.appointment.create({
              data: { ...data, status: 'PENDING' },
              select,
            });
          },
        });
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted },
    );
  }
  find(id: string) {
    return this.db.appointment.findUnique({
      where: { id },
      select: { ...select, review: { select: { id: true } } },
    });
  }
  withAppointmentLock<T>(
    id: string,
    action: (context: {
      appointment: AppointmentRecord | null;
      update(status: AppointmentStatus): Promise<AppointmentRecord>;
    }) => Promise<T>,
  ): Promise<T> {
    return this.db.$transaction(async (tx) => {
      // Acquire the business lock first, in the same order as booking and waitlist writes.
      await tx.$queryRaw`SELECT b.id FROM "Business" b JOIN "Appointment" a ON a."businessId" = b.id WHERE a.id = ${id}::uuid FOR UPDATE OF b`;
      await tx.$queryRaw`SELECT id FROM "Appointment" WHERE id = ${id}::uuid FOR UPDATE`;
      return action({
        appointment: await tx.appointment.findUnique({ where: { id }, select }),
        update: async (status) => {
          const appointment = await tx.appointment.update({
            where: { id },
            data: { status },
            select,
          });
          if (status === 'CANCELLED')
            await offerCancelledSlot(tx, id, new Date());
          return appointment;
        },
      });
    });
  }
  findWaitlistEntry(id: string, customerId: string) {
    return this.db.waitlistEntry.findFirst({
      where: { id, customerId },
      select: { businessId: true },
    });
  }
  listWaitlist(customerId: string) {
    return this.db.waitlistEntry.findMany({
      where: { customerId },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 50,
      select: {
        id: true,
        businessId: true,
        date: true,
        status: true,
        expiresAt: true,
        bookingId: true,
        business: { select: { name: true, timeZone: true } },
        source: { select: { startTime: true } },
      },
    });
  }
  async advanceExpiredOffers() {
    const now = new Date();
    const expired = await this.db.waitlistEntry.findMany({
      where: {
        status: 'OFFERED',
        expiresAt: { lte: now },
        sourceId: { not: null },
      },
      select: { id: true, businessId: true, sourceId: true },
      orderBy: { expiresAt: 'asc' },
      take: 100,
    });
    for (const entry of expired) {
      await this.withCreationLock(entry.businessId, async ({ tx }) => {
        const changed = await tx.waitlistEntry.updateMany({
          where: { id: entry.id, status: 'OFFERED', expiresAt: { lte: now } },
          data: { status: 'EXPIRED' },
        });
        if (changed.count && entry.sourceId)
          await offerCancelledSlot(tx, entry.sourceId, new Date());
      });
    }
  }
  findBusiness(id: string) {
    return this.db.business.findUnique({
      where: { id },
      select: { ownerId: true, timeZone: true },
    });
  }
  list(where: Prisma.AppointmentWhereInput, query: AppointmentListQuery) {
    return this.db.$transaction(
      [
        this.db.appointment.findMany({
          where,
          select,
          orderBy: [{ startTime: 'asc' }, { id: 'asc' }],
          skip: (query.page - 1) * query.limit,
          take: query.limit,
        }),
        this.db.appointment.count({ where }),
      ],
      { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead },
    );
  }
}
