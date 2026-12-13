const { WebSocketServer } = require('ws');
const THREE = require('three');
let nextId = 0; //counts # of players online
const clients = new Map(); // id -> ws
const players = new Map(); //stores player positions
const wss = new WebSocketServer({ port: 8080, host: '0.0.0.0' });
console.log('Server listening on port 8080');

wss.on('connection', (ws) => {
  const id = (nextId++);
  clients.set(id,ws);
  console.log(`Player ${id} connected`);

  ws.send(JSON.stringify({type: 'init', id: id}));

  //I haven't done any networking work before, so this was a learning experience.
  //I used Claude for the first few functions just to see what they looked like, and then 
  //Began modifying or copying them as needed --Diana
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
      for (const [, otherWs] of clients) {
        if (otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'bulletHitSand') {
      const out = JSON.stringify({ ...parsed });
      for (const [, otherWs] of clients) {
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
      for (const [, otherWs] of clients) {
        if (otherWs.readyState === 1) otherWs.send(out);
      }
    }

    if (parsed.type === 'obstacleBreaks') {
      const forces = [];
      for (let i = 0; i < parsed.pieceCount; i++) {
        const randomVelocity = new THREE.Vector3(
          (Math.random() * 330)-150,
          Math.random()*300,
          (Math.random() * 400)-200);
        const spinDirection = new THREE.Vector3(
          Math.random()* Math.sign(randomVelocity.x),
          Math.random(),
          Math.random()* Math.sign(randomVelocity.z));
        forces.push({randomVelocity,spinDirection});
      }
      const out = JSON.stringify({ ...parsed, forces: forces });
      for (const [, otherWs] of clients) {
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