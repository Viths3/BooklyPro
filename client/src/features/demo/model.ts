export const demoServices = [
  { id: 'corte', name: 'Corte de cabello', duration: 30, price: 12 },
  { id: 'barba', name: 'Diseño de barba', duration: 30, price: 8 },
  { id: 'completo', name: 'Corte y barba', duration: 60, price: 18 },
] as const;
export const demoProfessionals = ['Alex', 'Sam'] as const;
export type DemoStatus = 'Pendiente' | 'Confirmada' | 'Cancelada';
export interface DemoAppointment {
  id: string;
  serviceId: string;
  professional: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  status: DemoStatus;
}
export function slotsFor(
  serviceId: string,
  professional: string,
  date: string,
  appointments: DemoAppointment[],
) {
  const service = demoServices.find((s) => s.id === serviceId);
  if (!service) return [];
  return Array.from({ length: 14 }, (_, i) => 9 * 60 + i * 30)
    .filter((start) => start + service.duration <= 16 * 60)
    .filter(
      (start) =>
        !appointments.some(
          (a) =>
            a.status !== 'Cancelada' &&
            a.professional === professional &&
            a.date === date &&
            start < minutes(a.time) + a.duration &&
            start + service.duration > minutes(a.time),
        ),
    )
    .map(
      (m) =>
        String(Math.floor(m / 60)).padStart(2, '0') +
        ':' +
        String(m % 60).padStart(2, '0'),
    );
}
function minutes(time: string) {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return h * 60 + m;
}
export function demoDate(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}
