const WebSocket = require('ws');
const {
  createUnoDeck,
  shuffleDeck,
  dealCards
} = require('./deck');
const { createGameState } = require('./game');

let gameState = createGameState(2);

// Inicialización
gameState.deck = shuffleDeck(createUnoDeck());

const hands = dealCards(gameState.deck, 2);
gameState.players = hands.map((hand, index) => ({
  id: index,
  hand
}));

gameState.discardPile.push(gameState.deck.pop());
gameState.started = true;

// Creamos el servidor WebSocket en el puerto 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log('Servidor WebSocket escuchando en ws://localhost:8080');

// Evento: un cliente se conecta
wss.on('connection', (ws) => {
  console.log('🟢 Cliente conectado');

  // Enviamos un mensaje al cliente
  ws.send(JSON.stringify({
    type: 'welcome',
    message: 'Bienvenido al servidor WebSocket'
  }));

  // Evento: el servidor recibe un mensaje de este cliente
  ws.on('message', (data) => {
    console.log('📩 Mensaje recibido:', data.toString());
  });

  // Evento: el cliente se desconecta
  ws.on('close', () => {
    console.log('🔴 Cliente desconectado');
  });
});