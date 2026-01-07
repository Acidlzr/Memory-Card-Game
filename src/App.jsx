import { GameHeader } from "./components/GameHeader";
import Card from "./components/Card";  // <-- IMPORTANT
import React, { useState, useEffect } from "react";

const cardValues = [
  "🥝","🍌","🍇","🍉","🍐","🍍","🍊","🍎",
  "🥝","🍌","🍇","🍉","🍐","🍍","🍊","🍎"
];

function App() {
  const[cards, setCards] = useState([]);
  const[flippedCards, setFlippedCards] = useState([]);

  const initializeGame = () => {
    // SHUFFLE THE CARDS
    const finalCards = cardValues.map((value, index) => (
      {
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
      setCards(finalCards);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    // Dont allow clicking if the card is already flipped or already matched
    if (card.isFlipped || card.isMatched) {
      return;
    }
    //update the card flipped state
    const newCards = cards.map((c) => {
      if (c.id === card.id){
        return {...c, isFlipped: true};
      }else {
        return c; 
      }
    });

    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id]
    setFlippedCards(newFlippedCards);
    // check for the match if two cards are flipped
    if(flippedCards.length === 1){
      const firstCard = cards[flippedCards[0]];

      if(firstCard.value === card.value)
        alert("match")
    }
  };

  return (
    <div className="app">
      <GameHeader score={3} moves={10} />

      <div className="cards-grid">
        {cards.map((card, index) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;