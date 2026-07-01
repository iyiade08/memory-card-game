const Card = ({ card, isDisabled, onClick }) => {
  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <button
      aria-label={isRevealed ? `Revealed ${card.value}` : "Hidden card"}
      className={`card ${card.isFlipped ? "flipped" : ""} ${card.isMatched ? "matched" : ""}`}
      disabled={isDisabled || isRevealed}
      onClick={onClick}
      type="button"
    >
      <span className="card-front" aria-hidden="true">
        ?
      </span>
      <span className="card-back" aria-hidden={!isRevealed}>
        {card.value}
      </span>
    </button>
  );
};

export default Card;
