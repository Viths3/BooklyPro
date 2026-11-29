import { useState } from 'react';
import { useLanguage } from '../../lib/locale';
import { Button } from '../../components/common/ui';

const text = {
  es: {
    title: 'Simula una lista de espera',
    description:
      'Dos personas esperan el mismo cupo. Cancela la cita para ofrecerlo por orden de llegada.',
    states: [
      'Cita original confirmada',
      'Oferta para la primera persona',
      'Oferta para la segunda persona',
      'Cupo reservado una sola vez',
    ],
    cancel: 'Cancelar cita original',
    expire: 'Simular vencimiento de la primera oferta',
    confirm: 'Confirmar cupo',
    reset: 'Reiniciar simulación',
  },
  en: {
    title: 'Try the waitlist',
    description:
      'Two people are waiting for one slot. Cancel the appointment to offer it in arrival order.',
    states: [
      'Original appointment confirmed',
      'Offer for the first person',
      'Offer for the second person',
      'Slot booked exactly once',
    ],
    cancel: 'Cancel original appointment',
    expire: 'Simulate the first offer expiring',
    confirm: 'Confirm slot',
    reset: 'Restart simulation',
  },
};

export function WaitlistDemo() {
  const language = useLanguage();
  const t = text[language];
  const [step, setStep] = useState(0);
  return (
    <section
      className="demo-end"
      data-no-translate
      aria-labelledby="waitlist-demo-title"
    >
      <h2 id="waitlist-demo-title">{t.title}</h2>
      <p>{t.description}</p>
      <p role="status">{t.states[step]}</p>
      <div className="actions">
        {step === 0 && (
          <Button type="button" onClick={() => setStep(1)}>
            {t.cancel}
          </Button>
        )}
        {step === 1 && (
          <Button type="button" onClick={() => setStep(2)}>
            {t.expire}
          </Button>
        )}
        {(step === 1 || step === 2) && (
          <Button type="button" onClick={() => setStep(3)}>
            {t.confirm}
          </Button>
        )}
        {step !== 0 && (
          <Button type="button" onClick={() => setStep(0)}>
            {t.reset}
          </Button>
        )}
      </div>
    </section>
  );
}
