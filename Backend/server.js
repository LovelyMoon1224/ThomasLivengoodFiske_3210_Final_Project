const { WebSocketServer } = require('ws');
let nextId = 0; //counts # of players online
const clients = new Map(); // id -> ws
const players = new Map(); //stores player positions
const wss = new WebSocketServer({ port: 8080, host: '0.0.0.0' });
console.log('Server listening on port 8080');
const BOX_HALF = 5;      // your boxes are 10 wide, so half is 5
const RAY_LENGTH = 175;  // same number as `length` in spawnRay on the client

function checkHit(shooterId) {
  const targetId = shooterId === 0 ? 1 : 0;
  const shooter = players.get(shooterId);
  const target = players.get(targetId);

  if (!shooter || !target) return false; // the other player isn't connected

  const direction = shooter.z < 0 ? 1 : -1;
  const distance = (target.z - shooter.z) * direction;

  const inFront = distance > 0 && distance <= RAY_LENGTH;
  const lined_up = Math.abs(target.x - shooter.x) <= BOX_HALF;

  return inFront && lined_up;
}

wss.on('connection', (ws) => {
  const id = nextId++;
  clients.set(id,ws);
  players.set(id, { x: 0, z: id === 0 ? -50 : 50 });
  console.log(`Player ${id} connected`);

  ws.send(JSON.stringify({type: 'init', id: id}));

  ws.on('message', (data) => {
    const parsed = JSON.parse(data.toString());
    if (parsed.type === 'pos') {
      players.get(id).x = parsed.x;
    }
    const out = JSON.stringify({ type: 'msg', id: id, data: data.toString() });

    for (const [otherId, otherWs] of clients) {
      if (otherId !== id && otherWs.readyState === 1) {
        otherWs.send(out);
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