# UNO Online - Proyecto WebSockets

Este proyecto es una implementación básica del juego **UNO** para dos jugadores utilizando **Node.js**, **WebSockets** y una interfaz web con **HTML, CSS y JavaScript**.  

---

## Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado en tu máquina:

- [Node.js](https://nodejs.org/) (versión 16 o superior recomendada)
- Un navegador moderno (Chrome, Edge, Firefox)

---

## Instalación del Proyecto

1. **Clonar o descargar el repositorio**

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_REPOSITORIO>
```

2. **Instalar las dependencias**

Este proyecto utiliza el paquete ws para WebSockets.
```bash
npm install
npm install ws uuid
```

---

## Estructura del Proyecto

```pgsql
root/
|── client/
|   ├── index.html
|   ├── style.css
|   └── script.js
|── node_modules/
├── server/
|   ├── server.js
|   ├── deck.js
|   └── game.js
├── README.md
├── package-lock.json
└── package.json
```

---

## Funcionalidades

- **Juego de UNO**: Implementación básica de las reglas del juego UNO. Se ha simplificado la interfaz y la lógica al no ser el punto principal de la entrega.
- **WebSockets**: Comunicación bidireccional entre el servidor y los clientes.

## Ejecución del juego
1. **Ejecutar el servidor**

```bash
node start
```

2. **Abrir el juego en tu navegador**

Accederemos a client/index.html dentro del proyecto y abriremos con google/live server 2 pestañas en el navegador para simular los 2 jugadores.

---

## Notas importantes

El proyecto está diseñado para jugar localmente, sin conexión a Internet.

Para más de dos jugadores, es necesario abrir más clientes y asegurarse de que el servidor tenga configurados los jugadores correspondientes.

Si el mazo se agota, automáticamente se baraja la pila de descarte (excepto la última carta) para continuar el juego.