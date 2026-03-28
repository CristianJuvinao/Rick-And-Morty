// src/molecules/CharacterCard/CharacterCard.jsx
import { Badge } from '../../atoms/index.js';

export function CharacterCard({ character, style }) {
  return (
    <div className="character-card" style={style}>
      <div className="character-card__image-wrapper">
        <img
          src={character.image}
          alt={character.name}
          className="character-card__image"
          loading="lazy"
        />
        <div className="character-card__overlay" />
        <div className="character-card__status">
          <Badge status={character.status} />
        </div>
        <div className="character-card__number">#{character.id}</div>
      </div>

      <div className="character-card__info">
        <h3 className="character-card__name">{character.name}</h3>
        <div className="character-card__meta">
          <span className="character-card__species">
            {character.species}{character.type ? ` · ${character.type}` : ''}
          </span>
          <span className="character-card__location">
            <span className="character-card__location-label">📍</span>
            {character.location?.name || 'Desconocido'}
          </span>
        </div>
      </div>
    </div>
  );
}
