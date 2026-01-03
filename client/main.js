const statusDiv = document.getElementById('status');
const log = document.getElementById('log');
const sendBtn = document.getElementById('sendBtn');

// Conectamos al servidor WebSocket
const ws = new WebSocket('ws://localhost:8080');

// Conexión abierta
ws.onopen = () => {
  statusDiv.textContent = '🟢 Conectado al servidor';
};

// Mensajes recibidos del servidor
ws.onmessage = (event) => {
  log.textContent += `Servidor: ${event.data}\n`;
};

// Conexión cerrada
ws.onclose = () => {
  statusDiv.textContent = '🔴 Desconectado';
};

// Enviar mensaje al servidor
sendBtn.addEventListener('click', () => {
  const message = {
    type: 'client_message',
    content: 'Hola desde el cliente'
  };

  ws.send(JSON.stringify(message));
});
