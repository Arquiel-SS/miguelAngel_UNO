const statusDiv = document.getElementById('status');
const currentTurnSpan = document.getElementById('currentTurn');
const topCardDiv = document.getElementById('topCard');
const cardsContainer = document.getElementById('cardsContainer');
const drawBtn = document.getElementById('drawBtn');
const gameTitle = document.getElementById('gameTitle');

const ws = new WebSocket('ws://localhost:8080');
let playerId = null;
let gameState = null;

ws.onopen = () => { statusDiv.textContent = '🟢 Conectado al servidor'; }

ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  switch(msg.type) {
    case 'welcome':
      playerId = msg.playerId;
      gameTitle.textContent = `UNO ONLINE - Jugador ${playerId + 1}`;
      break;
    case 'game_state':
      gameState = msg.state;
      renderGame();
      break;
    case 'error':
      alert(msg.message);
      break;
  }
};

// Validación de jugada considerando color activo para +4
function isCardPlayable(card, topCard) {
  const activeColor = topCard.activeColor || topCard.color;

  if (card.color === 'wild') return true;
  if (card.color === activeColor) return true;
  if (card.type === topCard.type && card.type !== 'number') return true;
  if (card.type === 'number' && topCard.type === 'number' && card.value === topCard.value) return true;
  return false;
}

// Obtener imagen de carta
function getCardImage(card) {
  if (card.type === 'number') return `images/${card.color}_${card.value}.png`;
  if (card.type === 'skip') return `images/${card.color}_skip.png`;
  if (card.type === 'reverse') return `images/${card.color}_revert.png`;
  if (card.type === 'draw2') return `images/${card.color}_plustwo.png`;
  if (card.type === 'wild_draw4') return `images/plusfour.png`;
  return '';
}

// Render del juego
function renderGame() {
  if (!gameState) return;
  const player = gameState.players[playerId];
  const top = gameState.discardPile.at(-1);
  const isMyTurn = gameState.currentTurn === playerId;

  currentTurnSpan.textContent = isMyTurn ? "¡Es tu turno!" : `Turno de jugador ${gameState.currentTurn + 1}`;
  currentTurnSpan.style.color = isMyTurn ? "lime" : "red";

  drawBtn.disabled = !isMyTurn;
  drawBtn.style.background = isMyTurn ? "yellow" : "#555";

  // Carta superior
  topCardDiv.innerHTML = '';
  const topImg = document.createElement('img');
  topImg.className = 'card';
  topImg.src = getCardImage(top);
  topCardDiv.appendChild(topImg);

  // Ajuste dinámico del tamaño de cartas
  let cardWidth = 70, cardHeight = 100;
  if (player.hand.length > 10) { cardWidth = 50; cardHeight = 70; }
  if (player.hand.length > 15) { cardWidth = 40; cardHeight = 60; }

  // Mostrar mano del jugador
  cardsContainer.innerHTML = '';
  player.hand.forEach(card => {
    const img = document.createElement('img');
    img.className = 'card';
    img.src = getCardImage(card);
    img.style.width = `${cardWidth}px`;
    img.style.height = `${cardHeight}px`;

    const playable = isCardPlayable(card, top);
    img.classList.toggle('playable', playable && isMyTurn);
    if (playable && isMyTurn) {
      img.addEventListener('click', () => {
        if(card.type === 'wild_draw4'){
          const chosenColor = prompt("Elige un color: red, yellow, green, blue");
          ws.send(JSON.stringify({ type: 'play_card', cardId: card.id, chosenColor }));
        } else {
          ws.send(JSON.stringify({ type: 'play_card', cardId: card.id }));
        }
      });
    }

    cardsContainer.appendChild(img);
  });
}

// Botón robar carta
drawBtn.addEventListener('click', () => {
  ws.send(JSON.stringify({ type: 'draw_card' }));
});