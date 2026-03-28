// src/pages/Game/Game.jsx
import { MainLayout } from '../../templates/index.js';
import { GameBoard } from '../../organisms/index.js';

export function Game() {
  return (
    <MainLayout>
      <div className="game-page">
        <div className="game-page__header">
          <h1 className="game-page__title">🎮 Memoria Interdimensional</h1>
          <p className="game-page__subtitle">
            Encuentra todos los pares de personajes para escapar de la dimensión C-137
          </p>
        </div>

        <GameBoard />
      </div>
    </MainLayout>
  );
}
