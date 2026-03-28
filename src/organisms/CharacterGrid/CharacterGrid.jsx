// src/organisms/CharacterGrid/CharacterGrid.jsx
import { CharacterCard } from '../../molecules/index.js';
import { Button } from '../../atoms/index.js';

export function CharacterGrid({ characters, info, page, onPageChange }) {
  if (!characters?.length) {
    return (
      <div className="character-grid__empty">
        <span className="character-grid__empty-icon">🌌</span>
        <p className="character-grid__empty-text">
          No se encontraron personajes en esta dimensión
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="character-grid">
        {characters.map((char, i) => (
          <CharacterCard
            key={char.id}
            character={char}
            style={{ animationDelay: `${i * 0.04}s` }}
          />
        ))}
      </div>

      {info && info.pages > 1 && (
        <div className="pagination">
          <button
            className="pagination__btn"
            disabled={!info.prev}
            onClick={() => onPageChange(page - 1)}
          >
            ← Anterior
          </button>

          <span className="pagination__info">
            Página <span className="pagination__current">{page}</span> de {info.pages}
          </span>

          <button
            className="pagination__btn"
            disabled={!info.next}
            onClick={() => onPageChange(page + 1)}
          >
            Siguiente →
          </button>
        </div>
      )}
    </>
  );
}
