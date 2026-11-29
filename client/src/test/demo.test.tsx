import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { DemoPage } from '../features/demo/DemoPage';
import {
  slotsFor,
  demoDate,
  type DemoAppointment,
} from '../features/demo/model';

describe('isolated booking demo', () => {
  it('removes overlapping slots and releases cancellations', () => {
    const appointment: DemoAppointment = {
      id: 'a',
      serviceId: 'completo',
      professional: 'Alex',
      date: demoDate(1),
      time: '10:00',
      duration: 60,
      price: 18,
      status: 'Confirmada',
    };
    expect(
      slotsFor('corte', 'Alex', appointment.date, [appointment]),
    ).not.toContain('10:30');
    expect(
      slotsFor('completo', 'Alex', appointment.date, [appointment]),
    ).not.toContain('09:30');
    expect(slotsFor('corte', 'Sam', appointment.date, [appointment])).toContain(
      '10:30',
    );
    expect(
      slotsFor('corte', 'Alex', appointment.date, [
        { ...appointment, status: 'Cancelada' },
      ]),
    ).toContain('10:30');
  });
  it('books, confirms, prepares a message and cancels without contacting the API', async () => {
    const network = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/demo']}>
        <DemoPage />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: '09:00' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.click(
      screen.getByRole('button', { name: 'Confirmar reserva de ejemplo' }),
    );
    expect(screen.getByText('Tu cita ya tiene lugar.')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Ver en la agenda' }));
    const appointment = screen.getByText('09:00').closest('article')!;
    expect(within(appointment).getByText('Pendiente')).toBeVisible();
    await user.click(
      within(appointment).getByRole('button', { name: 'Confirmar' }),
    );
    expect(within(appointment).getByText('Confirmada')).toBeVisible();
    await user.click(
      screen.getByRole('button', { name: 'Preparar mensaje de WhatsApp' }),
    );
    expect(
      (screen.getByLabelText('Mensaje de ejemplo') as HTMLTextAreaElement)
        .value,
    ).toContain('confirmada');
    expect(
      screen.getByRole('link', { name: 'Abrir WhatsApp' }),
    ).toHaveAttribute('href', expect.stringContaining('https://wa.me/?text='));
    await user.click(
      within(appointment).getByRole('button', { name: 'Cancelar' }),
    );
    expect(within(appointment).getByText('Cancelada')).toBeVisible();
    expect(
      (screen.getByLabelText('Mensaje de ejemplo') as HTMLTextAreaElement)
        .value,
    ).toContain('cancelada');
    expect(network).not.toHaveBeenCalled();
  });
});
