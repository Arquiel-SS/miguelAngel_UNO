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
  if (card.type === topCard.type && card.type !== 'number') return true;
  if (card.type === 'number' && topCard.type === 'number' && card.value === topCard.value) return true;
  return false;
}

function addLog(message) {
  const logList = document.getElementById('logList');
  const li = document.createElement('li');
  li.textContent = message;
  logList.appendChild(li);
  logList.scrollTop = logList.scrollHeight;
}

function renderGame() {
  if (!gameState) return;
  const player = gameState.players[playerId];
  const top = gameState.discardPile.at(-1);
  const isMyTurn = gameState.currentTurn === playerId;

  currentTurnSpan.textContent = isMyTurn ? "¡Es tu turno!" : `Turno de jugador ${gameState.currentTurn + 1}`;
  currentTurnSpan.style.color = isMyTurn ? "green" : "red";

  drawBtn.disabled = !isMyTurn;
  drawBtn.style.background = isMyTurn ? "yellow" : "#ccc";

  document.getElementById('hand').classList.toggle('active', isMyTurn);

  topCardDiv.textContent = top.type === 'number' ? top.value : top.type;
  topCardDiv.className = `card ${top.color}`;

  cardsContainer.innerHTML = '';
  player.hand.forEach(card => {
    const div = document.createElement('div');
    div.className = `card ${card.color}`;
    div.textContent = card.type === 'number' ? card.value : card.type;

    const playable = isCardPlayable(card, top);
    if (playable && isMyTurn) {
      div.classList.remove('invalid');
      div.addEventListener('click', () => ws.send(JSON.stringify({ type: 'play_card', cardId: card.id })));
    } else {
      div.classList.add('invalid');
    }

    cardsContainer.appendChild(div);
  });

  if (gameState.lastAction) addLog(gameState.lastAction);
}

drawBtn.addEventListener('click', () => {
  ws.send(JSON.stringify({ type: 'draw_card' }));
});
