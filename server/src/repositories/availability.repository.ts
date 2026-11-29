import { Prisma, type PrismaClient } from '../generated/prisma/client.js';
import type { DayOfWeek } from '../generated/prisma/enums.js';
export function createAvailabilityReader(
  tx: Prisma.TransactionClient,
  exceptOfferId?: string,
) {
  return {
    business: (id: string, dayOfWeek: DayOfWeek) =>
      tx.business.findUnique({
        where: { id },
        select: {
          active: true,
          timeZone: true,
          schedules: {
            where: { dayOfWeek },
            select: { openingTime: true, closingTime: true, active: true },
          },
        },
      }),
    service: (id: string) =>
      tx.service.findUnique({
        where: { id },
        select: {
          businessId: true,
          active: true,
          durationMinutes: true,
          price: true,
        },
      }),
    employee: (id: string, dayOfWeek: DayOfWeek, serviceId: string) =>
      tx.employee.findUnique({
        where: { id },
        select: {
          businessId: true,
          active: true,
          services: { where: { serviceId }, select: { serviceId: true } },
          schedules: {
            where: { dayOfWeek },
            select: { startTime: true, endTime: true, active: true },
          },
        },
      }),
    appointments: async (employeeId: string, start: Date, end: Date) => {
      const interval = { startTime: { lt: end }, endTime: { gt: start } };
      const times = { startTime: true, endTime: true } as const;
      const [bookings, offers] = await Promise.all([
        tx.appointment.findMany({
          where: {
            employeeId,
            status: { in: ['PENDING', 'CONFIRMED'] },
            ...interval,
          },
          select: times,
        }),
        tx.waitlistEntry.findMany({
          where: {
            ...(exceptOfferId ? { id: { not: exceptOfferId } } : {}),
            employeeId,
            status: 'OFFERED',
            source: interval,
          },
          select: { source: { select: times } },
        }),
      ]);
      return [
        ...bookings,
        ...offers.flatMap(({ source }) => (source ? [source] : [])),
      ];
    },
  };
}
export class AvailabilityRepository {
  constructor(private readonly db: PrismaClient) {}
  read<T>(
    action: (
      context: ReturnType<typeof createAvailabilityReader>,
    ) => Promise<T>,
  ): Promise<T> {
    // Consistent read snapshot; this endpoint does not reserve or lock slots.
    return this.db.$transaction((tx) => action(createAvailabilityReader(tx)), {
      isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead,
    });
  }
}

export type AvailabilityReader = ReturnType<typeof createAvailabilityReader>;
