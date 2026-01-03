// game.js - Lógica del juego UNO

function createGameState(numPlayers) {
  return {
    players: [],       // Cada jugador: { id, hand }
    deck: [],          // Mazo restante
    discardPile: [],   // Pila de cartas jugadas
    currentTurn: 0,    // Turno actual (playerId)
    direction: 1,      // Dirección del juego (1 normal, -1 reverse)
    started: false
  };
}

// Validar si carta es jugable
function isValidPlay(card, topCard) {
  // Comodines siempre válidos
  if (card.color === 'wild') return true;

  // Color coincide
  if (card.color === topCard.color) return true;

  // Tipo especial coincide (skip, reverse, draw2)
  if (card.type === topCard.type && card.type !== 'number') return true;

  // Número coincide
  if (card.type === 'number' && topCard.type === 'number' && card.value === topCard.value) {
    return true;
  }

  return false;
}


// Pasar turno
function nextTurn(gameState) {
  const numPlayers = gameState.players.length;
  gameState.currentTurn =
    (gameState.currentTurn + gameState.direction + numPlayers) % numPlayers;
}

// Aplicar efecto de carta especial
function applyCardEffect(card, gameState) {
  switch (card.type) {
    case 'skip':
      nextTurn(gameState);
      break;

    case 'reverse':
      gameState.direction *= -1;
      break;

    case 'draw2':
      nextTurn(gameState);
      const nextPlayer = gameState.players[gameState.currentTurn];
      nextPlayer.hand.push(gameState.deck.pop(), gameState.deck.pop());
      break;

    case 'wild':
    case 'wild_draw4':
      // Elegir color aleatorio
      card.chosenColor = ['red', 'green', 'blue', 'yellow'][
        Math.floor(Math.random() * 4)
      ];

      if (card.type === 'wild_draw4') {
        nextTurn(gameState);
        const p = gameState.players[gameState.currentTurn];
        for (let i = 0; i < 4; i++) p.hand.push(gameState.deck.pop());
      }
      break;
  }
  nextTurn(gameState);
}

// Jugar carta
function playCard(playerId, cardId, gameState) {
  const player = gameState.players[playerId];

  // Validar turno
  if (gameState.currentTurn !== playerId) return { error: 'No es tu turno' };

  // Encontrar carta
  const cardIndex = player.hand.findIndex(c => c.id === cardId);
  if (cardIndex === -1) return { error: 'Carta no encontrada' };

  const card = player.hand[cardIndex];
  const topCard = gameState.discardPile.at(-1);

  // VALIDACIÓN REAL
  if (!isValidPlay(card, topCard)) return { error: 'Carta no válida' };

  // Jugar carta
  player.hand.splice(cardIndex, 1);
  gameState.discardPile.push(card);

  // Aplicar efecto
  applyCardEffect(card, gameState);

  return { success: true };
}


// Robar carta
function drawCard(playerId, gameState) {
  const player = gameState.players[playerId];
  if (gameState.currentTurn !== playerId) {
    return { error: 'No es tu turno' };
  }

  player.hand.push(gameState.deck.pop());
  nextTurn(gameState);

  return { success: true };
}

module.exports = { createGameState, isValidPlay, nextTurn, applyCardEffect, playCard, drawCard };
