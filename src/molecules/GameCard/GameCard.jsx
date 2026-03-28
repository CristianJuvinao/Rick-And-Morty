// src/molecules/GameCard/GameCard.jsx
export function GameCard({ card, isFlipped, isMatched, onClick }) {
  return (
    <div
      className={`game-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={!isMatched && !isFlipped ? onClick : undefined}
    >
      <div className="game-card__inner">
        {/* Back face */}
        <div className="game-card__face game-card__back">
          <div className="game-card__back-pattern" />
          <span className="game-card__back-icon">🧬</span>
        </div>

        {/* Front face */}
        <div className="game-card__face game-card__front">
          <img src={card.image} alt={card.name} loading="lazy" />
          <div className="game-card__front-info">
            <div className="game-card__front-name">{card.name}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
