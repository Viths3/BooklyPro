import type { Prisma } from '../generated/prisma/client.js';
import { localDate } from '../utils/availability-time.js';

export async function offerCancelledSlot(
  tx: Prisma.TransactionClient,
  id: string,
  now: Date,
) {
  const source = await tx.appointment.findUniqueOrThrow({
    where: { id },
    include: { business: { select: { timeZone: true } } },
  });
  if (source.status !== 'CANCELLED' || source.startTime <= now) return;
  await tx.waitlistEntry.updateMany({
    where: { sourceId: id, status: 'OFFERED', expiresAt: { lte: now } },
    data: { status: 'EXPIRED' },
  });
  const occupied = await tx.appointment.findFirst({
    where: {
      employeeId: source.employeeId,
      status: { in: ['PENDING', 'CONFIRMED'] },
      startTime: { lt: source.endTime },
      endTime: { gt: source.startTime },
    },
    select: { id: true },
  });
  if (occupied || (await activeOffer(tx, source, now))) return;
  const next = await tx.waitlistEntry.findFirst({
    where: {
      businessId: source.businessId,
      employeeId: source.employeeId,
      serviceId: source.serviceId,
      date: localDate(source.startTime, source.business.timeZone),
      status: 'WAITING',
      customerId: { not: source.customerId },
    },
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
  });
  if (!next) return;
  await tx.waitlistEntry.update({
    where: { id: next.id },
    data: {
      sourceId: id,
      status: 'OFFERED',
      expiresAt: new Date(
        Math.min(source.startTime.getTime(), now.getTime() + 15 * 60_000),
      ),
    },
  });
}

export function activeOffer(
  tx: Prisma.TransactionClient,
  slot: { employeeId: string; startTime: Date; endTime: Date },
  now?: Date,
  exceptId?: string,
) {
  return tx.waitlistEntry.findFirst({
    where: {
      id: exceptId ? { not: exceptId } : undefined,
      employeeId: slot.employeeId,
      status: 'OFFERED',
      expiresAt: now ? { gt: now } : undefined,
      source: {
        startTime: { lt: slot.endTime },
        endTime: { gt: slot.startTime },
      },
    },
    select: { id: true },
  });
}
