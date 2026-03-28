// src/molecules/NavBar/NavBar.jsx
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Button } from '../../atoms/index.js';

export function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <NavLink to="/" className="navbar__logo">
          <div className="navbar__logo-icon">🧬</div>
          <span className="navbar__logo-text">R&M Universe</span>
        </NavLink>

        <div className="navbar__nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}
          >
            <span className="navbar__link-icon">🏠</span>
            <span className="navbar__link-text">Inicio</span>
          </NavLink>
          <NavLink
            to="/characters"
            className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}
          >
            <span className="navbar__link-icon">👽</span>
            <span className="navbar__link-text">Personajes</span>
          </NavLink>
          <NavLink
            to="/game"
            className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}
          >
            <span className="navbar__link-icon">🎮</span>
            <span className="navbar__link-text">Juego</span>
          </NavLink>
        </div>

        <div className="navbar__right">
          {user && (
            <div className="navbar__user">
              <div className="navbar__user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="navbar__user-name">{user.name}</span>
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={logout}>
            ⏻ Salir
          </Button>
        </div>
      </div>
    </nav>
  );
}
