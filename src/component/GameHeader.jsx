const GameHeader = ({ score, totalPairs, moves, onReset }) => {
  return (
    <header className="game-header">
      <h1>Memory Card Game</h1>
      <div className="stats">
        <div className="stat-item">
          <span className="stat-label">Score:</span>
          <span className="stat-value">
            {score}/{totalPairs}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Moves:</span>
          <span className="stat-value">{moves}</span>
        </div>
      </div>
      <button className="reset-btn" onClick={onReset} type="button">
        Reset Game
      </button>
    </header>
  );
};

export default GameHeader;
