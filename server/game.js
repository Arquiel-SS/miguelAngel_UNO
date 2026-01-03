// game.js - lógica del juego UNO

function createGameState(numPlayers) {
  return {
    players: [],
    deck: [],
    discardPile: [],
    currentTurn: 0,
    direction: 1,
    started: false,
    lastAction: null
  };
}

function isValidPlay(card, topCard) {
  const activeColor = topCard.activeColor || topCard.color;

  if (card.color === 'wild') return true;
  if (card.color === activeColor) return true;
  if (card.type === topCard.type && card.type !== 'number') return true;
  if (card.type === 'number' && topCard.type === 'number' && card.value === topCard.value) return true;
  return false;
}

function nextTurn(gameState) {
  const numPlayers = gameState.players.length;
  gameState.currentTurn = (gameState.currentTurn + gameState.direction + numPlayers) % numPlayers;
}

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
    case 'wild_draw4':
      nextTurn(gameState);
      const p = gameState.players[gameState.currentTurn];
      for (let i = 0; i < 4; i++) p.hand.push(gameState.deck.pop());
      break;
  }
  nextTurn(gameState);
}

function playCard(playerId, cardId, gameState, chosenColor = null) {
  const player = gameState.players[playerId];
  if (gameState.currentTurn !== playerId) return { error: 'No es tu turno' };

  const cardIndex = player.hand.findIndex(c => c.id === cardId);
  if (cardIndex === -1) return { error: 'Carta no encontrada' };

  const card = player.hand[cardIndex];
  const topCard = gameState.discardPile.at(-1);

  if (!isValidPlay(card, topCard)) return { error: 'Carta no válida' };

  // Sacar carta de la mano y poner en descarte
  player.hand.splice(cardIndex, 1);
  
  // FIX: si es +4, asignar el color elegido como activeColor
  if (card.type === 'wild_draw4') {
    card.activeColor = chosenColor || 'red'; // si no viene, default rojo
  } else {
    card.activeColor = card.color;
  }

  gameState.discardPile.push(card);
  gameState.lastAction = `Jugador ${playerId + 1} jugó ${card.color} ${card.type === 'number' ? card.value : card.type}`;

  applyCardEffect(card, gameState);
  return { success: true };
}

function drawCard(playerId, gameState) {
  const player = gameState.players[playerId];
  if (gameState.currentTurn !== playerId) return { error: 'No es tu turno' };

  const card = gameState.deck.pop();
  player.hand.push(card);
  gameState.lastAction = `Jugador ${playerId + 1} robó una carta`;
  nextTurn(gameState);

  return { success: true };
}

module.exports = { createGameState, isValidPlay, nextTurn, applyCardEffect, playCard, drawCard };