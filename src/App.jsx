import { useEffect, useRef, useState } from "react";
import Card from "./component/Card";
import GameHeader from "./component/GameHeader";

const CARD_VALUES = [
  "\u{1F34E}",
  "\u{1F34C}",
  "\u{1F347}",
  "\u{1F348}",
  "\u{1F349}",
  "\u{1F34D}",
  "\u{1F34F}",
  "\u{1F352}",
];

const shuffle = (items) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
};

const createDeck = () =>
  shuffle(
    CARD_VALUES.flatMap((value, index) => [
      {
        id: `${index}-a`,
        value,
        isFlipped: false,
        isMatched: false,
      },
      {
        id: `${index}-b`,
        value,
        isFlipped: false,
        isMatched: false,
      },
    ]),
  );

const App = () => {
  const [cards, setCards] = useState(createDeck);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const turnTimeoutRef = useRef(null);

  const clearPendingTurn = () => {
    if (turnTimeoutRef.current) {
      clearTimeout(turnTimeoutRef.current);
      turnTimeoutRef.current = null;
    }
  };

  const initializeGame = () => {
    clearPendingTurn();
    setCards(createDeck());
    setMoves(0);
    setFlippedCards([]);
    setIsLocked(false);
  };

  useEffect(() => {
    return () => {
      if (turnTimeoutRef.current) {
        clearTimeout(turnTimeoutRef.current);
      }
    };
  }, []);

  const handleCardClick = (card) => {
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2 ||
      flippedCards.includes(card.id)
    ) {
      return;
    }

    const nextFlippedCards = [...flippedCards, card.id];

    setCards((currentCards) =>
      currentCards.map((currentCard) =>
        currentCard.id === card.id
          ? { ...currentCard, isFlipped: true }
          : currentCard,
      ),
    );
    setFlippedCards(nextFlippedCards);

    if (flippedCards.length === 0) {
      return;
    }

    const firstCard = cards.find(
      (currentCard) => currentCard.id === flippedCards[0],
    );

    if (!firstCard) {
      return;
    }

    setMoves((currentMoves) => currentMoves + 1);
    setIsLocked(true);

    if (firstCard.value === card.value) {
      turnTimeoutRef.current = setTimeout(() => {
        setCards((currentCards) =>
          currentCards.map((currentCard) =>
            nextFlippedCards.includes(currentCard.id)
              ? { ...currentCard, isMatched: true }
              : currentCard,
          ),
        );
        setFlippedCards([]);
        setIsLocked(false);
        turnTimeoutRef.current = null;
      }, 450);
      return;
    }

    turnTimeoutRef.current = setTimeout(() => {
      setCards((currentCards) =>
        currentCards.map((currentCard) =>
          nextFlippedCards.includes(currentCard.id)
            ? { ...currentCard, isFlipped: false }
            : currentCard,
        ),
      );
      setFlippedCards([]);
      setIsLocked(false);
      turnTimeoutRef.current = null;
    }, 800);
  };

  const score = cards.filter((card) => card.isMatched).length / 2;
  const hasWon = cards.length > 0 && cards.every((card) => card.isMatched);

  return (
    <main className="app">
      <GameHeader
        score={score}
        totalPairs={CARD_VALUES.length}
        moves={moves}
        onReset={initializeGame}
      />

      {hasWon && (
        <section className="win-message" role="status" aria-live="polite">
          <h2>You won!</h2>
          <p>Completed in {moves} moves.</p>
        </section>
      )}

      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            card={card}
            isDisabled={isLocked}
            key={card.id}
            onClick={() => handleCardClick(card)}
          />
        ))}
      </div>
    </main>
  );
};

export default App;
