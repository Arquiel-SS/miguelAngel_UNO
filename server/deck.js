// deck.js - funciones para crear y manejar baraja UNO

function createUnoDeck() {
  const deck = [];
  const colors = ['red', 'yellow', 'green', 'blue'];

  // Cartas numéricas y especiales
  colors.forEach(color => {
    deck.push({ id: `${color}_0_1`, color, type: 'number', value: 0 });

    for (let n = 1; n <= 9; n++) {
      for (let i = 1; i <= 2; i++) {
        deck.push({ id: `${color}_${n}_${i}`, color, type: 'number', value: n });
      }
    }

    ['skip', 'reverse', 'draw2'].forEach(type => {
      for (let i = 1; i <= 2; i++) {
        deck.push({ id: `${color}_${type}_${i}`, color, type });
      }
    });
  });

  // Comodines +4
  for (let i = 1; i <= 4; i++) {
    deck.push({ id: `wild_draw4_${i}`, color: 'wild', type: 'wild_draw4' });
  }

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
  const hands = Array.from({ length: numPlayers }, () => []);
  for (let i = 0; i < cardsPerPlayer; i++) {
    for (let p = 0; p < numPlayers; p++) {
      hands[p].push(deck.pop());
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

module.exports = { createUnoDeck, shuffleDeck, dealCards, drawInitialCard };