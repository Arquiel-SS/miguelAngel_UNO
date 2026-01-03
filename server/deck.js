function createUnoDeck() {
  const deck = [];
  const colors = ['red', 'yellow', 'green', 'blue'];

  // Cartas numéricas
  colors.forEach(color => {
    // Un solo 0
    deck.push({
      id: `${color}_0_1`,
      color,
      type: 'number',
      value: 0
    });

    // Dos copias de 1–9
    for (let n = 1; n <= 9; n++) {
      for (let i = 1; i <= 2; i++) {
        deck.push({
          id: `${color}_${n}_${i}`,
          color,
          type: 'number',
          value: n
        });
      }
    }

    // Cartas especiales
    ['skip', 'reverse', 'draw2'].forEach(type => {
      for (let i = 1; i <= 2; i++) {
        deck.push({
          id: `${color}_${type}_${i}`,
          color,
          type
        });
      }
    });
  });

  // Comodines
  ['wild', 'wild_draw4'].forEach(type => {
    for (let i = 1; i <= 4; i++) {
      deck.push({
        id: `${type}_${i}`,
        color: 'wild',
        type
      });
    }
  });

  return deck;
}

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function dealCards(deck, numPlayers, cardsPerPlayer = 7) {
  const hands = [];

  for (let i = 0; i < numPlayers; i++) {
    hands.push([]);
  }

  for (let card = 0; card < cardsPerPlayer; card++) {
    for (let player = 0; player < numPlayers; player++) {
      hands[player].push(deck.pop());
    }
  }

  return hands;
}

function drawInitialCard(deck) {
  let card;

  do {
    card = deck.pop();
  } while (card.color === 'wild');

  return card;
}

module.exports = {
  createUnoDeck,
  shuffleDeck,
  dealCards,
  drawInitialCard
};