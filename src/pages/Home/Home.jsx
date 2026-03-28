// src/pages/Home/Home.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../../templates/index.js';
import { CharacterCard } from '../../molecules/index.js';
import { Button, Spinner } from '../../atoms/index.js';
import { getCharacters, getApiInfo } from '../../services/rickmortyApi.js';
import { useAuth } from '../../context/AuthContext.jsx';

export function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [chars, apiInfo] = await Promise.all([
          getCharacters({ page: 1 }),
          getApiInfo(),
        ]);
        // Tomar 4 personajes destacados al azar de la primera página
        const shuffled = [...chars.results].sort(() => Math.random() - 0.5);
        setFeatured(shuffled.slice(0, 4));
        setInfo(apiInfo);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <MainLayout>
      <div className="home-page">
        {/* Hero */}
        <section className="home-page__hero">
          <div className="home-page__hero-eyebrow">
            <span>🌀</span>
            <span>Portal abierto · Multiverso activo</span>
          </div>

          <h1 className="home-page__hero-title">
            Explora el Universo
            <span>Rick & Morty</span>
          </h1>

          <p className="home-page__hero-sub">
            Bienvenido, <strong style={{ color: 'var(--color-portal)' }}>{user?.name}</strong>.
            Navega por cientos de personajes de todas las dimensiones,
            o pon a prueba tu memoria en el juego interactivo.
          </p>

          <div className="home-page__hero-actions">
            <Button variant="portal" size="lg" onClick={() => navigate('/characters')}>
              👽 Ver personajes
            </Button>
            <Button variant="acid" size="lg" onClick={() => navigate('/game')}>
              🎮 Jugar ahora
            </Button>
          </div>
        </section>

        {/* Stats */}
        {info && (
          <div className="home-page__stats">
            <div className="home-stat">
              <span className="home-stat__number">{info.count}</span>
              <span className="home-stat__label">Personajes totales</span>
            </div>
            <div className="home-stat">
              <span className="home-stat__number">{info.pages}</span>
              <span className="home-stat__label">Páginas de datos</span>
            </div>
            <div className="home-stat">
              <span className="home-stat__number">∞</span>
              <span className="home-stat__label">Dimensiones</span>
            </div>
          </div>
        )}

        {/* Featured characters */}
        <section className="home-page__featured">
          <h2 className="home-page__section-title">
            ⭐ Personajes destacados
          </h2>

          {loading ? (
            <Spinner center />
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '24px',
            }}>
              {featured.map((char, i) => (
                <CharacterCard
                  key={char.id}
                  character={char}
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Button variant="ghost" onClick={() => navigate('/characters')}>
              Ver todos los personajes →
            </Button>
          </div>
        </section>

        {/* Game CTA */}
        <section style={{
          marginTop: '64px',
          textAlign: 'center',
          padding: '48px',
          background: 'var(--color-card-bg)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          backdropFilter: 'blur(12px)',
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🎮</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            fontWeight: 900,
            color: 'var(--color-acid)',
            textShadow: '0 0 30px var(--color-acid)',
            marginBottom: '8px',
          }}>
            Juego de Memoria Interdimensional
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 24px' }}>
            Encuentra los pares de personajes antes de que el portal se cierre.
            3 niveles de dificultad disponibles.
          </p>
          <Button variant="acid" size="lg" onClick={() => navigate('/game')}>
            Iniciar misión
          </Button>
        </section>
      </div>
    </MainLayout>
  );
}
