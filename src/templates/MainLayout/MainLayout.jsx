// src/templates/MainLayout/MainLayout.jsx
import { NavBar } from '../../molecules/index.js';

export function MainLayout({ children }) {
  return (
    <div className="main-layout">
      {/* Fondo animado */}
      <div className="main-layout__bg" aria-hidden="true">
        <div className="main-layout__bg-stars" />
        <div className="main-layout__bg-nebula" />
        <div className="main-layout__bg-nebula-2" />
      </div>

      <NavBar />

      <main className="main-layout__content">
        {children}
      </main>
    </div>
  );
}
