import { NavLink, Outlet } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/users', label: 'Usuarios' },
  { to: '/posts', label: 'Publicaciones' },
];

export default function Layout({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const themeLabel = isDark ? 'Modo claro' : 'Modo oscuro';

  return (
    <div className="app-shell">
      <aside className="left-sidebar" aria-label="Navegación principal">
        <div>
          <NavLink to="/" className="brand-mark">
            <span className="brand-icon" aria-hidden="true">
              𝕏
            </span>
            <span>social_net</span>
          </NavLink>

          <nav className="nav-list">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <NavLink to="/posts" className="btn btn-primary sidebar-cta">
            Nueva publicación
          </NavLink>
        </div>

        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={`Cambiar a ${themeLabel.toLowerCase()}`}
        >
          <span>{isDark ? '☀️' : '🌙'} {themeLabel}</span>
          <span>{isDark ? 'Oscuro' : 'Claro'}</span>
        </button>
      </aside>

      <main className="main-column">
        <div className="mobile-topbar">
          <NavLink to="/" className="brand-mark">
            <span className="brand-icon" aria-hidden="true">
              𝕏
            </span>
            <span>social_net</span>
          </NavLink>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onToggleTheme}
            aria-label={`Cambiar a ${themeLabel.toLowerCase()}`}
          >
            {isDark ? '☀️ Claro' : '🌙 Oscuro'}
          </button>
        </div>

        <Outlet />
      </main>

      <aside className="right-sidebar" aria-label="Panel informativo">
        <section className="widget-card">
          <h2>Explora social_net</h2>
          <p className="widget-copy">
            Conecta con nuevas personas o súmate a la conversación en el feed.
          </p>
          <div className="hero-actions">
            <NavLink to="/users" className="btn btn-secondary">
              Ver usuarios
            </NavLink>
            <NavLink to="/posts" className="btn btn-primary">
              Ir al feed
            </NavLink>
          </div>
        </section>
      </aside>

      <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
