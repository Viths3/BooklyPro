import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '../components/common/ui';
import { demoServices } from '../features/demo/model';
export function HomePage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('corte');
  return (
    <>
      <section className="digital-hero">
        <div className="container digital-hero-grid">
          <div className="digital-intro">
            <h1>
              Encuentra tu lugar.
              <br />
              Conecta tu día.
            </h1>
            <p>
              Elige servicio, profesional y horario. Tu agenda también
              evoluciona.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/demo">
                Probar demo
              </Link>
              <Link className="hero-catalog-link" to="/businesses">
                Explorar negocios
              </Link>
            </div>
          </div>
          <aside className="digital-picker" aria-label="Cómo reservar">
            <div className="picker-top">
              <span>Barbería de ejemplo</span>
              <span>Demo sin registro</span>
            </div>
            <h2>¿Qué toca hoy?</h2>
            <div className="picker-services">
              {demoServices.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={selected === service.id}
                  onClick={() => setSelected(service.id)}
                >
                  <span className="service-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span>
                    {service.name}
                    <small>{service.duration} minutos</small>
                  </span>
                  <span aria-hidden="true" className="picker-check"></span>
                </button>
              ))}
            </div>
            <Link
              className="button button-primary"
              to={'/demo?service=' + selected}
            >
              Elegir horario
            </Link>
            <nav className="picker-route" aria-label="Recorrido de la demo">
              <span>Servicio</span>
              <Link to={'/demo?service=' + selected}>Horario</Link>
              <Link to="/demo?view=agenda">Agenda</Link>
            </nav>
          </aside>
        </div>
        <div className="hero-coordinate" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>
      <section className="container digital-discovery">
        <div>
          <h2>Explora negocios.</h2>
          <p>
            Servicios, precios y disponibilidad de negocios reales del catálogo.
          </p>
        </div>
        <form
          className="home-search"
          onSubmit={(event) => {
            event.preventDefault();
            const search = String(
              new FormData(event.currentTarget).get('search') ?? '',
            ).trim();
            navigate(
              '/businesses' +
                (search ? '?' + new URLSearchParams({ search }) : ''),
            );
          }}
        >
          <Input
            id="home-search"
            name="search"
            label="¿Qué negocio buscas?"
            type="search"
            placeholder="Nombre del negocio"
            maxLength={150}
          />
          <Button type="submit">Buscar negocios</Button>
        </form>
        <Link className="text-link" to="/businesses">
          Ver todos los negocios
        </Link>
      </section>
      <section className="digital-how">
        <div className="container">
          <h2>
            Una cita,
            <br />
            tres decisiones.
          </h2>
          <ol className="digital-route">
            <li>
              <span>01</span>
              <div>
                <h3>Elige el servicio</h3>
                <p>Revisa el precio, la duración y las reseñas del negocio.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Encuentra un horario</h3>
                <p>Selecciona al profesional y consulta su disponibilidad.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Confirma tu reserva</h3>
                <p>Inicia sesión y guarda la cita en tu cuenta.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="container digital-workspaces">
        <div className="workspace-title">
          <h2>
            De tu cita
            <br />a toda tu agenda.
          </h2>
          <Link className="button button-primary" to="/demo?view=agenda">
            Probar la agenda del negocio
          </Link>
          <p>Demo con datos ficticios. No se crean reservas reales.</p>
        </div>
        <div className="workspace-links">
          <article>
            <h3>Ten tus citas a mano.</h3>
            <p>
              Consulta los detalles, cancela si cambian tus planes y comparte tu
              experiencia después de la visita.
            </p>
            <Link className="text-link" to="/dashboard/appointments">
              Ir a mis citas
            </Link>
          </article>
          <article>
            <h3>Organiza tu agenda.</h3>
            <p>
              Gestiona servicios, equipo, horarios y reservas desde el panel de
              tu negocio.
            </p>
            <Link className="text-link" to="/dashboard/businesses">
              Gestionar mi negocio
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
