// server.js - Orquestador + WebSocket
const WebSocket = require('ws');
const {
  createUnoDeck,
  shuffleDeck,
  dealCards,
  drawInitialCard
} = require('./deck');

const { createGameState, playCard, drawCard } = require('./game');

const wss = new WebSocket.Server({ port: 8080 });

let clients = [];
let nextPlayerId = 0;

// Inicializar juego para 2 jugadores
const NUM_PLAYERS = 2;
let gameState = createGameState(NUM_PLAYERS);
gameState.deck = shuffleDeck(createUnoDeck());
const hands = dealCards(gameState.deck, NUM_PLAYERS);
gameState.players = hands.map((hand, idx) => ({ id: idx, hand }));
gameState.discardPile.push(drawInitialCard(gameState.deck));
gameState.started = true;

// Broadcast de estado
function broadcastGameState() {
  clients.forEach(client => {
    client.send(JSON.stringify({ type: 'game_state', state: gameState }));
  });
}

// Manejar mensajes de cliente
function handleClientMessage(ws, msg) {
  const playerId = ws.playerId;

  switch (msg.type) {
    case 'play_card':
      const result = playCard(playerId, msg.cardId, gameState);
      if (result.error) ws.send(JSON.stringify({ type: 'error', message: result.error }));
      broadcastGameState();
      break;

    case 'draw_card':
      const drawResult = drawCard(playerId, gameState);
      if (drawResult.error) ws.send(JSON.stringify({ type: 'error', message: drawResult.error }));
      broadcastGameState();
      break;
  }
}

// Conexión de cliente
wss.on('connection', (ws) => {
  const playerId = nextPlayerId++;
  ws.playerId = playerId;
  clients.push(ws);

  ws.send(JSON.stringify({ type: 'welcome', playerId }));
  broadcastGameState();

  ws.on('message', (message) => {
    const msg = JSON.parse(message);
    handleClientMessage(ws, msg);
  });

  ws.on('close', () => {
    clients = clients.filter(c => c !== ws);
  });
});

console.log('Servidor WebSocket UNO escuchando en ws://localhost:8080');
