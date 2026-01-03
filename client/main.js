const statusDiv = document.getElementById('status');
const currentTurnSpan = document.getElementById('currentTurn');
const topCardDiv = document.getElementById('topCard');
const cardsContainer = document.getElementById('cardsContainer');
const drawBtn = document.getElementById('drawBtn');

const ws = new WebSocket('ws://localhost:8080');
let playerId = null;
let gameState = null;

ws.onopen = () => { statusDiv.textContent = '🟢 Conectado al servidor'; }

ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);

  switch(msg.type) {
    case 'welcome':
      playerId = msg.playerId;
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

function isCardPlayable(card, topCard) {
  if (card.color === 'wild') return true;
  if (card.color === topCard.color) return true;
  if (card.type === topCard.type) return true;
  if (card.type === 'number' && card.value === topCard.value) return true;
  return false;
}

function renderGame() {
  if (!gameState) return;
  const player = gameState.players[playerId];
  const top = gameState.discardPile.at(-1);

  // Indicar turno
  const isMyTurn = gameState.currentTurn === playerId;
  currentTurnSpan.textContent = isMyTurn ? "¡Es tu turno!" : `Turno de jugador ${gameState.currentTurn + 1}`;
  currentTurnSpan.style.color = isMyTurn ? "green" : "red";
  drawBtn.disabled = !isMyTurn;
  drawBtn.style.background = isMyTurn ? "yellow" : "#ccc";

  // Carta superior
  topCardDiv.textContent = `${top.color} ${top.type === 'number' ? top.value : top.type}`;

  // Renderizar mano
  cardsContainer.innerHTML = '';
  player.hand.forEach(card => {
    const div = document.createElement('div');
    div.className = 'card';
    div.textContent = `${card.color} ${card.type === 'number' ? card.value : card.type}`;

    // Validación visual
    const playable = isCardPlayable(card, top);

    if (playable && isMyTurn) {
      div.style.borderColor = "green";
      div.style.cursor = "pointer";
      div.addEventListener('click', () => {
        ws.send(JSON.stringify({ type: 'play_card', cardId: card.id }));
      });
    } else {
      div.style.opacity = "0.4";
      div.style.cursor = "not-allowed";
    }

    cardsContainer.appendChild(div);
  });
}

// Botón robar carta
drawBtn.addEventListener('click', () => {
  ws.send(JSON.stringify({ type: 'draw_card' }));
});