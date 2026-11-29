import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { Button, ErrorMessage } from '../../components/common/ui';
import { getLocale } from '../../lib/locale';
import { useAuth } from '../auth/AuthProvider';

const listSchema = z.object({
  data: z.array(
    z.object({
      id: z.uuid(),
      date: z.iso.date(),
      status: z.enum(['WAITING', 'OFFERED', 'EXPIRED', 'CLAIMED']),
      bookingId: z.uuid().nullable(),
      expiresAt: z.iso.datetime().nullable(),
      source: z.object({ startTime: z.iso.datetime() }).nullable(),
      business: z.object({ name: z.string(), timeZone: z.string() }),
    }),
  ),
});
const labels = {
  WAITING: 'En espera',
  OFFERED: 'Cupo disponible',
  EXPIRED: 'Oferta vencida',
  CLAIMED: 'Cupo reservado',
};

export function WaitlistPanel({ now }: { now: number }) {
  const { session, user } = useAuth();
  const cache = useQueryClient();
  const queryKey = ['waitlist', user?.id];
  const list = useQuery({
    queryKey,
    queryFn: async ({ signal }) =>
      listSchema.parse(
        await session.request('/api/appointments/waitlist', { signal }),
      ).data,
    refetchInterval: 15_000,
    retry: false,
  });
  const claim = useMutation({
    mutationFn: (id: string) =>
      session.request('/api/appointments/waitlist/' + id + '/claim', {
        method: 'POST',
      }),
    onSettled: async () => {
      await cache.invalidateQueries();
    },
  });
  if (!list.data?.length) return null;
  return (
    <section className="appointment-section" aria-label="Lista de espera">
      <h2>Lista de espera</h2>
      <ul>
        {list.data.map((entry) => {
          const format = new Intl.DateTimeFormat(getLocale(), {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: entry.business.timeZone,
          });
          const offered =
            entry.status === 'OFFERED' &&
            entry.expiresAt &&
            Date.parse(entry.expiresAt) > now;
          return (
            <li key={entry.id}>
              <strong data-no-translate>{entry.business.name}</strong>{' '}
              {entry.date} · <span>{labels[entry.status]}</span>
              {offered && entry.source && entry.expiresAt && (
                <div>
                  <p>
                    <span>Horario ofrecido</span>{' '}
                    <time>
                      {format.format(new Date(entry.source.startTime))}
                    </time>
                  </p>
                  <p>
                    <span>Confirma antes de</span>{' '}
                    <time>{format.format(new Date(entry.expiresAt))}</time>
                  </p>
                  <Button
                    type="button"
                    disabled={claim.isPending}
                    onClick={() => claim.mutate(entry.id)}
                  >
                    Confirmar cupo
                  </Button>
                </div>
              )}
              {entry.bookingId && (
                <Link to={'/appointments/' + entry.bookingId}>Ver cita</Link>
              )}
            </li>
          );
        })}
      </ul>
      {claim.isError && <ErrorMessage error={claim.error} />}
    </section>
  );
}
