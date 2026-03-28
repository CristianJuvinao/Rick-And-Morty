// src/organisms/GameBoard/GameBoard.jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import { GameCard } from '../../molecules/index.js';
import { Button } from '../../atoms/index.js';
import { getMultipleCharacters } from '../../services/rickmortyApi.js';
import { Spinner } from '../../atoms/index.js';

const DIFFICULTY = {
  easy:   { pairs: 6,  cols: '4x4', label: 'Fácil' },
  medium: { pairs: 10, cols: '5x4', label: 'Medio' },
  hard:   { pairs: 12, cols: '6x4', label: 'Difícil' },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// IDs fijos para no depender de páginas aleatorias
const POOL_IDS = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24];

export function GameBoard() {
  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);   // índices volteados activos
  const [matched, setMatched] = useState([]);   // ids de pares encontrados
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [won, setWon] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bestScore, setBestScore] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('rm_best') || '{}'); } catch { return {}; }
  });

  const timerRef = useRef(null);
  const lockRef = useRef(false);

  // Construye el tablero
  const buildBoard = useCallback(async (diff) => {
    setLoading(true);
    setWon(false);
    setMoves(0);
    setTime(0);
    setFlipped([]);
    setMatched([]);
    setPlaying(false);
    clearInterval(timerRef.current);

    const { pairs } = DIFFICULTY[diff];
    // Selecciona IDs aleatorios del pool
    const selectedIds = shuffle(POOL_IDS).slice(0, pairs);

    try {
      const characters = await getMultipleCharacters(selectedIds);
      // Duplica y baraja
      const doubled = shuffle([
        ...characters.map((c, i) => ({ ...c, uid: `${c.id}-a` })),
        ...characters.map((c, i) => ({ ...c, uid: `${c.id}-b` })),
      ]);
      setCards(doubled);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Inicia juego
  useEffect(() => { buildBoard(difficulty); }, []);

  // Timer
  useEffect(() => {
    if (playing && !won) {
      timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, won]);

  // Detección de victoria
  useEffect(() => {
    if (!cards.length) return;
    const totalPairs = cards.length / 2;
    if (matched.length === totalPairs) {
      setWon(true);
      setPlaying(false);
      // Guardar mejor puntaje
      const key = difficulty;
      const current = bestScore[key];
      const score = { moves, time };
      if (!current || moves < current.moves || (moves === current.moves && time < current.time)) {
        const next = { ...bestScore, [key]: score };
        setBestScore(next);
        sessionStorage.setItem('rm_best', JSON.stringify(next));
      }
    }
  }, [matched, cards]);

  const handleCardClick = useCallback((index) => {
    if (lockRef.current) return;
    if (flipped.includes(index)) return;
    if (matched.includes(cards[index].id)) return;

    if (!playing) setPlaying(true);

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      lockRef.current = true;
      setMoves(m => m + 1);
      const [i1, i2] = newFlipped;
      if (cards[i1].id === cards[i2].id) {
        // ¡Par encontrado!
        setMatched(prev => [...prev, cards[i1].id]);
        setFlipped([]);
        lockRef.current = false;
      } else {
        // No coinciden: voltear de vuelta
        setTimeout(() => {
          setFlipped([]);
          lockRef.current = false;
        }, 900);
      }
    }
  }, [flipped, matched, cards, playing]);

  const restart = () => buildBoard(difficulty);

  const changeDifficulty = (diff) => {
    setDifficulty(diff);
    buildBoard(diff);
  };

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`;

  const { pairs, cols } = DIFFICULTY[difficulty];
  const best = bestScore[difficulty];

  if (loading) return <Spinner center size="lg" />;

  return (
    <div className="game-board">
      {/* Stats */}
      <div className="game-board__header">
        <div className="game-stat">
          <div className="game-stat__label">Movimientos</div>
          <div className="game-stat__value game-stat__value--plasma">{moves}</div>
        </div>
        <div className="game-stat">
          <div className="game-stat__label">Tiempo</div>
          <div className="game-stat__value">{formatTime(time)}</div>
        </div>
        <div className="game-stat">
          <div className="game-stat__label">Pares {matched.length}/{pairs}</div>
          <div className="game-stat__value game-stat__value--acid">
            {Math.round((matched.length / pairs) * 100)}%
          </div>
        </div>
      </div>

      {/* Controles */}
      <div className="game-board__controls">
        <div className="game-board__difficulty">
          {Object.entries(DIFFICULTY).map(([key, val]) => (
            <button
              key={key}
              className={`difficulty-btn ${difficulty === key ? 'active' : ''}`}
              onClick={() => changeDifficulty(key)}
            >
              {val.label}
            </button>
          ))}
        </div>
        <Button variant="plasma" size="sm" onClick={restart}>
          ↺ Reiniciar
        </Button>
        {best && (
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.6rem',
            color: 'var(--color-text-muted)',
            letterSpacing: '0.08em',
          }}>
            🏆 Mejor: {best.moves} mov · {formatTime(best.time)}
          </span>
        )}
      </div>

      {/* Tablero */}
      <div className={`game-board__grid game-board__grid--${cols}`}>
        {cards.map((card, index) => (
          <GameCard
            key={card.uid}
            card={card}
            isFlipped={flipped.includes(index) || matched.includes(card.id)}
            isMatched={matched.includes(card.id)}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      {/* Modal de victoria */}
      {won && (
        <div className="game-win">
          <div className="game-win__card">
            <span className="game-win__emoji">🎉</span>
            <h2 className="game-win__title">¡Wubba Lubba Dub Dub!</h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '8px' }}>
              ¡Completaste el tablero!
            </p>
            <div className="game-win__stats">
              <div className="game-win__stat">
                <span className="game-win__stat-value">{moves}</span>
                <span className="game-win__stat-label">Movimientos</span>
              </div>
              <div className="game-win__stat">
                <span className="game-win__stat-value">{formatTime(time)}</span>
                <span className="game-win__stat-label">Tiempo</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="portal" onClick={restart}>Jugar de nuevo</Button>
              {difficulty !== 'hard' && (
                <Button variant="acid" onClick={() => {
                  const next = difficulty === 'easy' ? 'medium' : 'hard';
                  changeDifficulty(next);
                }}>
                  Subir dificultad ↑
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
