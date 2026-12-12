const { WebSocketServer } = require('ws');
const THREE = require('three');
let nextId = 0; //counts # of players online
const clients = new Map(); // id -> ws
const players = new Map(); //stores player positions
const wss = new WebSocketServer({ port: 8080, host: '0.0.0.0' });
console.log('Server listening on port 8080');


class Player {
  constructor(id) {
    this.id = id;
    this.hatHitbox = new THREE.Box3();
    this.neckBox = new THREE.Box3();
    this.headHitbox = new THREE.Box3();
    this.bodyHitbox = new THREE.Box3();
    
  }
}


wss.on('connection', (ws) => {
  const id = (nextId++);
  clients.set(id,ws);
  console.log(`Player ${id} connected`);

  ws.send(JSON.stringify({type: 'init', id: id}));

  ws.on('message', (data) => {
    const parsed = JSON.parse(data.toString());
    if (parsed.type === 'start' && id === 0) {
      for (const [, clientWs] of clients) {
        if (clientWs.readyState === 1) {
          clientWs.send(JSON.stringify({ type: 'gameStart', numPlayers: clients.size }));

        }
      }
    }

    if (parsed.type === 'anim') {
      const out = JSON.stringify({ ...parsed, id });
      for (const [otherId, otherWs] of clients) {
        if (otherId !== id && otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'pos') {
      const out = JSON.stringify({ ...parsed, id });
      for (const [otherId, otherWs] of clients) {
        if (otherId !== id && otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'fire') {
      const out = JSON.stringify({ ...parsed, id });
      for (const [otherId, otherWs] of clients) {
        if (otherId !== id && otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'reload') {
      const out = JSON.stringify({ ...parsed, id });
      for (const [otherId, otherWs] of clients) {
        if (otherId !== id && otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'hit') {
      const out = JSON.stringify({ ...parsed, id });
      for (const [otherId, otherWs] of clients) {
        if (otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'loadObstacles') {
      const numObstacles = Math.floor(Math.random() * 6) + 10; //At most 15 obstacles at least 10
      const obstaclePositions = [];
      for (let i = 0; i < numObstacles; i++) {
        const randomX = (Math.random() * 330)-150; //The same bounds placed on current player movement +- 20 units
        const randomZ = (Math.random() * 400)-200; //Between -200 and 200 (50 units away from players)
        obstaclePositions.push({ x: randomX, z: randomZ })
        
      }
      const out = JSON.stringify({ ...parsed, obstaclePositions: obstaclePositions });
      for (const [otherId, otherWs] of clients) {
        if (otherWs.readyState === 1) otherWs.send(out);
      }
    }

  });

  ws.on('close', () => {
    clients.delete(id);
    players.delete(id);
    console.log(`Player ${id} disconnected`);
  })
});
/*
cd C:\Users\bacon\OneDrive\Documents\GitHub\ThomasLivengoodFiske_3210_Final_Project
npx.cmd http-server -p 8000 -c-1
Diana's personal cmd to run the server in the backend.
*/ 