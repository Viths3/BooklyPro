import { useLanguage, translateText } from '../../lib/locale';
import { getLocale } from '../../lib/locale';
import { useState } from 'react';
import { WaitlistDemo } from './WaitlistDemo';
import { Link, useSearchParams } from 'react-router-dom';
import {
  demoServices,
  demoProfessionals,
  demoDate,
  slotsFor,
  type DemoAppointment,
  type DemoStatus,
} from './model';
const money = (value: number) =>
  new Intl.NumberFormat(getLocale(), {
    style: 'currency',
    currency: 'USD',
  }).format(value);
function initialAppointments(): DemoAppointment[] {
  return [
    {
      id: 'demo-1',
      serviceId: 'corte',
      professional: 'Alex',
      date: demoDate(1),
      time: '10:00',
      duration: 30,
      price: 12,
      status: 'Pendiente',
    },
    {
      id: 'demo-2',
      serviceId: 'completo',
      professional: 'Sam',
      date: demoDate(1),
      time: '14:00',
      duration: 60,
      price: 18,
      status: 'Confirmada',
    },
  ];
}
export function DemoPage() {
  const language = useLanguage();
  const [params, setParams] = useSearchParams();
  const mode = params.get('view') === 'agenda' ? 'agenda' : 'reserva';
  const [appointments, setAppointments] = useState(initialAppointments);
  const [serviceId, setServiceId] = useState(
    demoServices.find((s) => s.id === params.get('service'))?.id ?? 'corte',
  );
  const [professional, setProfessional] = useState<string>('Alex'),
    [date, setDate] = useState(demoDate(1)),
    [time, setTime] = useState(''),
    [step, setStep] = useState(0),
    [created, setCreated] = useState<DemoAppointment | null>(null),
    [notice, setNotice] = useState(''),
    [showMessage, setShowMessage] = useState(false);
  const [agendaDate, setAgendaDate] = useState(demoDate(1)),
    [employeeFilter, setEmployeeFilter] = useState('');
  const service = demoServices.find((s) => s.id === serviceId)!;
  const available = slotsFor(serviceId, professional, date, appointments);
  const validDate =
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    date >= demoDate(1) &&
    date <= demoDate(30);
  const rows = appointments
    .filter(
      (a) =>
        a.date === agendaDate &&
        (!employeeFilter || a.professional === employeeFilter),
    )
    .sort((a, b) => a.time.localeCompare(b.time));
  const currentCreated = created
    ? appointments.find((a) => a.id === created.id)
    : undefined;
  const message =
    currentCreated && language === 'en'
      ? `Hello. Your example appointment for ${translateText(serviceName(currentCreated.serviceId))} with ${currentCreated.professional} is ${translateText(currentCreated.status)}. Date: ${currentCreated.date}. Time: ${currentCreated.time}. This message belongs to a demonstration.`
      : currentCreated
        ? 'Hola. Tu cita de ejemplo para ' +
          serviceName(currentCreated.serviceId) +
          ' con ' +
          currentCreated.professional +
          ' está ' +
          currentCreated.status.toLowerCase() +
          '. Fecha: ' +
          currentCreated.date +
          '. Hora: ' +
          currentCreated.time +
          '. Este mensaje pertenece a una demostración.'
        : '';
  function changeMode(view: string) {
    setParams({ view });
    setNotice('');
  }
  function status(id: string, next: DemoStatus) {
    setAppointments((list) =>
      list.map((a) => (a.id === id ? { ...a, status: next } : a)),
    );
    setNotice(
      next === 'Confirmada'
        ? 'Cita confirmada en la demo. No se envió ningún mensaje.'
        : 'Cita cancelada en la demo. El horario vuelve a estar disponible.',
    );
  }
  function reset() {
    setAppointments(initialAppointments());
    setStep(0);
    setCreated(null);
    setTime('');
    setShowMessage(false);
    setNotice('Demo reiniciada. Los cambios solo existen en esta pestaña.');
  }
  function book() {
    if (
      !validDate ||
      !slotsFor(serviceId, professional, date, appointments).includes(time)
    ) {
      setStep(2);
      setTime('');
      setNotice('Ese horario ya no está disponible. Elige otro.');
      return;
    }
    const appointment: DemoAppointment = {
      id: 'demo-' + crypto.randomUUID(),
      serviceId,
      professional,
      date,
      time,
      duration: service.duration,
      price: service.price,
      status: 'Pendiente',
    };
    setAppointments((list) => [...list, appointment]);
    setCreated(appointment);
    setAgendaDate(date);
    setNotice('Cita de ejemplo creada. Puedes verla en la agenda del negocio.');
  }
  return (
    <section className="container demo-page" aria-labelledby="demo-title">
      <div className="demo-heading">
        <div>
          <h1 id="demo-title">Prueba el siguiente nivel.</h1>
          <p>Una barbería ficticia. Dos vistas de la misma reserva.</p>
        </div>
        <button
          type="button"
          className="button button-secondary"
          onClick={reset}
        >
          Reiniciar demo
        </button>
      </div>
      <div className="demo-toolbar">
        <nav aria-label="Vistas de la demo">
          <button
            type="button"
            aria-pressed={mode === 'reserva'}
            onClick={() => changeMode('reserva')}
            aria-label="Reservar como cliente"
          >
            Reservar
          </button>
          <button
            type="button"
            aria-pressed={mode === 'agenda'}
            onClick={() => changeMode('agenda')}
            aria-label="Agenda del negocio"
          >
            Ver agenda
          </button>
        </nav>
        <p>Sin registro. Datos de ejemplo.</p>
      </div>
      <p className="demo-notice" role="status">
        {notice}
      </p>
      {mode === 'reserva' ? (
        <div className="demo-console">
          <aside className="demo-context">
            <h2>
              Barbería
              <br />
              de ejemplo.
            </h2>
            <p>Reserva un servicio y cambia a la agenda para gestionarlo.</p>
            <dl>
              <div>
                <dt>Servicio</dt>
                <dd>{service.name}</dd>
              </div>
              <div>
                <dt>Duración</dt>
                <dd>{service.duration} minutos</dd>
              </div>
              <div>
                <dt>Precio de ejemplo</dt>
                <dd>{money(service.price)}</dd>
              </div>
            </dl>
            <p>
              Esta prueba no crea citas reales, no cobra ni contacta a nadie.
            </p>
          </aside>
          <div className="demo-booking">
            {currentCreated ? (
              <div className="demo-success">
                <span className="success-symbol" aria-hidden="true">
                  ✓
                </span>
                <h2>Tu cita ya tiene lugar.</h2>
                <p>
                  Reserva de ejemplo: {currentCreated.date},{' '}
                  {currentCreated.time}, con {currentCreated.professional}.
                </p>
                <p className="demo-state">{currentCreated.status}</p>
                <div className="demo-action-row">
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => changeMode('agenda')}
                  >
                    Ver en la agenda
                  </button>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => {
                      setCreated(null);
                      setStep(0);
                      setTime('');
                      setShowMessage(false);
                    }}
                  >
                    Probar otra reserva
                  </button>
                </div>
              </div>
            ) : (
              <>
                <ol className="demo-steps" aria-label="Pasos de la reserva">
                  {['Servicio', 'Profesional', 'Horario', 'Confirmación'].map(
                    (label, index) => (
                      <li
                        key={label}
                        aria-current={step === index ? 'step' : undefined}
                        className={index <= step ? 'reached' : ''}
                      >
                        <span>{index + 1}</span>
                        {label}
                      </li>
                    ),
                  )}
                </ol>
                {step === 0 && (
                  <>
                    <h2>Elige tu servicio.</h2>
                    <div className="demo-options">
                      {demoServices.map((item) => (
                        <button
                          className="demo-option"
                          type="button"
                          key={item.id}
                          aria-pressed={serviceId === item.id}
                          onClick={() => {
                            setServiceId(item.id);
                            setTime('');
                          }}
                        >
                          <span>
                            {item.name}
                            <small>{item.duration} minutos</small>
                          </span>
                          <strong>{money(item.price)}</strong>
                          <span aria-hidden="true" className="demo-selection" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 1 && (
                  <>
                    <h2>Conecta con tu profesional.</h2>
                    <div className="demo-options">
                      {demoProfessionals.map((name, index) => (
                        <button
                          className="demo-option"
                          type="button"
                          key={name}
                          aria-pressed={professional === name}
                          onClick={() => {
                            setProfessional(name);
                            setTime('');
                          }}
                        >
                          <span className="demo-avatar" aria-hidden="true">
                            {name[0]}
                          </span>
                          <span>
                            {name}
                            <small>Profesional de ejemplo {index + 1}</small>
                          </span>
                          <span aria-hidden="true" className="demo-selection" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <h2>Encuentra tu momento.</h2>
                    <label className="demo-date" htmlFor="demo-date">
                      Fecha de ejemplo
                      <input
                        id="demo-date"
                        type="date"
                        min={demoDate(1)}
                        max={demoDate(30)}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          setTime('');
                        }}
                      />
                    </label>
                    {!validDate ? (
                      <p role="alert">
                        Elige una fecha entre mañana y los próximos 30 días.
                      </p>
                    ) : (
                      <fieldset className="demo-slots">
                        <legend>Horarios disponibles</legend>
                        {available.length ? (
                          available.map((slot) => (
                            <button
                              className="demo-slot"
                              key={slot}
                              type="button"
                              aria-pressed={time === slot}
                              onClick={() => setTime(slot)}
                            >
                              {slot}
                            </button>
                          ))
                        ) : (
                          <p>
                            No quedan horarios. Prueba otro día o profesional.
                          </p>
                        )}
                      </fieldset>
                    )}
                  </>
                )}
                {step === 3 && (
                  <>
                    <h2>Todo listo para tu cita.</h2>
                    <dl className="demo-summary">
                      <div>
                        <dt>Servicio</dt>
                        <dd>{service.name}</dd>
                      </div>
                      <div>
                        <dt>Profesional</dt>
                        <dd>{professional}</dd>
                      </div>
                      <div>
                        <dt>Fecha</dt>
                        <dd>{date}</dd>
                      </div>
                      <div>
                        <dt>Hora</dt>
                        <dd>{time}</dd>
                      </div>
                      <div>
                        <dt>Precio de ejemplo</dt>
                        <dd>{money(service.price)}</dd>
                      </div>
                    </dl>
                    <p className="demo-disclaimer">
                      Al confirmar solo se crea una reserva ficticia en esta
                      pestaña.
                    </p>
                  </>
                )}
                <div className="demo-action-row">
                  {step > 0 && (
                    <button
                      className="button button-secondary"
                      type="button"
                      onClick={() => setStep((value) => value - 1)}
                    >
                      Volver
                    </button>
                  )}
                  {step < 3 ? (
                    <button
                      className="button button-primary"
                      type="button"
                      disabled={
                        step === 2 && (!validDate || !available.includes(time))
                      }
                      onClick={() => setStep((value) => value + 1)}
                    >
                      Continuar
                    </button>
                  ) : (
                    <button
                      className="button button-primary"
                      type="button"
                      onClick={book}
                    >
                      Crear cita de ejemplo
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="demo-agenda">
          <div className="agenda-heading">
            <div>
              <h2>Tu día, conectado.</h2>
              <p>
                Confirma o cancela citas. Los horarios se actualizan en la
                reserva.
              </p>
            </div>
            <div className="agenda-filters">
              <label htmlFor="agenda-date">
                Fecha
                <input
                  id="agenda-date"
                  type="date"
                  value={agendaDate}
                  onChange={(e) => setAgendaDate(e.target.value)}
                />
              </label>
              <label htmlFor="agenda-professional">
                Profesional
                <select
                  id="agenda-professional"
                  value={employeeFilter}
                  onChange={(e) => setEmployeeFilter(e.target.value)}
                >
                  <option value="">Todo el equipo</option>
                  {demoProfessionals.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <div className="agenda-list">
            {rows.length ? (
              rows.map((a) => (
                <article className="agenda-row" key={a.id}>
                  <time>{a.time}</time>
                  <div>
                    <h3>{serviceName(a.serviceId)}</h3>
                    <p>
                      {a.professional}, {a.duration} minutos
                    </p>
                  </div>
                  <span
                    className={'demo-status status-' + a.status.toLowerCase()}
                  >
                    {a.status}
                  </span>
                  <div className="agenda-actions">
                    {a.status === 'Pendiente' && (
                      <button
                        className="button button-primary"
                        type="button"
                        onClick={() => status(a.id, 'Confirmada')}
                      >
                        Confirmar
                      </button>
                    )}
                    {a.status !== 'Cancelada' && (
                      <button
                        className="button button-secondary"
                        type="button"
                        onClick={() => status(a.id, 'Cancelada')}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <p className="demo-empty">
                No hay citas para esta selección. Crea una desde la vista de
                cliente.
              </p>
            )}
          </div>
          {currentCreated && (
            <div className="demo-whatsapp">
              <h3>La confirmación, lista para compartir.</h3>
              <p>Prepara un mensaje con la cita que acabas de crear.</p>
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setShowMessage((value) => !value)}
              >
                {showMessage
                  ? 'Ocultar mensaje'
                  : 'Preparar mensaje de WhatsApp'}
              </button>
              {showMessage && (
                <>
                  <label htmlFor="demo-message">
                    Mensaje de ejemplo
                    <textarea
                      id="demo-message"
                      rows={4}
                      value={message}
                      readOnly
                    />
                  </label>
                  <a
                    className="button button-primary"
                    href={'https://wa.me/?text=' + encodeURIComponent(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir WhatsApp
                  </a>
                  <p>
                    Elegirás el destinatario en WhatsApp. No se envía
                    automáticamente.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      )}
      <WaitlistDemo />
      <div className="demo-end">
        <p>
          Todo es temporal: al recargar se reinicia. Para una reserva real, usa
          el catálogo.
        </p>
        <Link className="text-link" to="/businesses">
          Explorar catálogo de negocios
        </Link>
        <a
          className="text-link"
          href="https://viths-nomad.up.railway.app/#contacto"
          target="_blank"
          rel="noopener noreferrer"
        >
          Quiero un sistema para mi negocio
        </a>
      </div>
    </section>
  );
}
function serviceName(id: string) {
  return demoServices.find((s) => s.id === id)?.name ?? 'Servicio de ejemplo';
}
