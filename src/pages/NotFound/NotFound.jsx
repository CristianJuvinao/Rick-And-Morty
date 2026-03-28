// src/pages/NotFound/NotFound.jsx
import { useNavigate } from 'react-router-dom';
import { Button } from '../../atoms/index.js';

export function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="notfound-page">
      <span className="notfound-page__portal-gif">🌀</span>
      <div className="notfound-page__code">404</div>
      <h2 className="notfound-page__title">Dimensión no encontrada</h2>
      <p className="notfound-page__desc">
        Parece que este portal te llevó a una dimensión inexistente.
        Rick necesita recalibrarlo.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button variant="portal" size="lg" onClick={() => navigate('/')}>
          🏠 Volver al inicio
        </Button>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          ← Dimensión anterior
        </Button>
      </div>
    </div>
  );
}
