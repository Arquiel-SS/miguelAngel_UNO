// deck.js - funciones para crear y manejar baraja UNO

function createUnoDeck() {
  const deck = [];
  const colors = ['red', 'yellow', 'green', 'blue'];

  // Cartas numéricas y especiales
  colors.forEach(color => {
    // Un 0 por color
    deck.push({ id: `${color}_0_1`, color, type: 'number', value: 0 });

    // Dos copias de 1-9
    for (let n = 1; n <= 9; n++) {
      for (let i = 1; i <= 2; i++) {
        deck.push({ id: `${color}_${n}_${i}`, color, type: 'number', value: n });
      }
    }

    // Cartas especiales: skip, reverse, draw2 (2 por color)
    ['skip', 'reverse', 'draw2'].forEach(type => {
      for (let i = 1; i <= 2; i++) {
        deck.push({ id: `${color}_${type}_${i}`, color, type });
      }
    });
  });

  // Comodines
  ['wild', 'wild_draw4'].forEach(type => {
    for (let i = 1; i <= 4; i++) {
      deck.push({ id: `${type}_${i}`, color: 'wild', type });
    }
  });

  return deck;
}

// Mezclar la baraja (Fisher-Yates)
function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// Repartir cartas
function dealCards(deck, numPlayers, cardsPerPlayer = 7) {
  const hands = Array.from({ length: numPlayers }, () => []);
  for (let i = 0; i < cardsPerPlayer; i++) {
    for (let p = 0; p < numPlayers; p++) {
      hands[p].push(deck.pop());
    }
  }
  return hands;
}

// Sacar carta inicial (no comodín)
function drawInitialCard(deck) {
  let card;
  do {
    card = deck.pop();
  } while (card.color === 'wild');
  return card;
}

module.exports = { createUnoDeck, shuffleDeck, dealCards, drawInitialCard };
