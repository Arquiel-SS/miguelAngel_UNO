function createGameState(numPlayers) {
  return {
    players: [],
    deck: [],
    discardPile: [],
    currentTurn: 0,
    direction: 1, // para reverse
    started: false
  };
}

function nextTurn(gameState) {
  const numPlayers = gameState.players.length;

  gameState.currentTurn =
    (gameState.currentTurn + gameState.direction + numPlayers) % numPlayers;
}

function isValidPlay(card, topCard) {
  if (card.color === 'wild') return true;
  if (card.color === topCard.color) return true;
  if (card.type === topCard.type) return true;
  if (card.type === 'number' && card.value === topCard.value) return true;

  return false;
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

    case 'wild':
    case 'wild_draw4':
      // Simplificación: color elegido aleatorio
      card.chosenColor = ['red', 'green', 'blue', 'yellow']
        [Math.floor(Math.random() * 4)];

      if (card.type === 'wild_draw4') {
        nextTurn(gameState);
        const p = gameState.players[gameState.currentTurn];
        for (let i = 0; i < 4; i++) p.hand.push(gameState.deck.pop());
      }
      break;
  }
  nextTurn(gameState);
}

function playCard(playerId, cardId, gameState) {
  const player = gameState.players[playerId];

  if (gameState.currentTurn !== playerId) {
    return { error: 'No es tu turno' };
  }

  const cardIndex = player.hand.findIndex(c => c.id === cardId);
  if (cardIndex === -1) {
    return { error: 'Carta no encontrada' };
  }

  const card = player.hand[cardIndex];
  const topCard = gameState.discardPile.at(-1);

  if (!isValidPlay(card, topCard)) {
    return { error: 'Carta no válida' };
  }

  player.hand.splice(cardIndex, 1);
  gameState.discardPile.push(card);

  applyCardEffect(card, gameState);

  return { success: true };
}

function drawCard(playerId, gameState) {
  const player = gameState.players[playerId];

  if (gameState.currentTurn !== playerId) {
    return { error: 'No es tu turno' };
  }

  player.hand.push(gameState.deck.pop());
  nextTurn(gameState);

  return { success: true };
}


module.exports = { 
    createGameState,
    playCard,
    drawCard,
    nextTurn,
    isValidPlay,
    applyCardEffect
 };