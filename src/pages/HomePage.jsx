import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <header className="sticky-header">
        <div>
          <h1>Inicio</h1>
          <p className="sticky-subtitle">Tu espacio para conversar y compartir</p>
        </div>
      </header>

      <section className="home-hero">
        <span className="hero-badge">Bienvenido a social_net</span>
        <h2>Comparte tus ideas, descubre historias y conecta con la comunidad.</h2>
        <p>
          Entérate de las noticias del momento, conoce a las personas que forman parte de
          esta red y publica lo que estás pensando en cuestión de segundos.
        </p>

        <div className="hero-actions">
          <Link to="/users" className="btn btn-primary">
            Explorar Usuarios
          </Link>
          <Link to="/posts" className="btn btn-secondary">
            Ver Publicaciones
          </Link>
        </div>
      </section>

      <section className="home-cards" aria-label="Accesos principales">
        <article className="feature-card">
          <div>
            <h3>Conoce a la comunidad</h3>
            <p>
              Explora los perfiles de quienes participan en social_net, mira dónde
              trabajan y entra directo a leer sus publicaciones.
            </p>
          </div>
          <div>
            <Link to="/users" className="btn btn-accent-ghost">
              Ir a Usuarios →
            </Link>
          </div>
        </article>

        <article className="feature-card">
          <div>
            <h3>Lo último en el feed</h3>
            <p>
              Mantente al día con temas de actualidad, publica nuevas historias y
              edita o actualiza tus mensajes cuando lo necesites.
            </p>
          </div>
          <div>
            <Link to="/posts" className="btn btn-accent-ghost">
              Ir a Publicaciones →
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
