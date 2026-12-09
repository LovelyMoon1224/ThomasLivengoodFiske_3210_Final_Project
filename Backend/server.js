const { WebSocketServer } = require('ws');
const THREE = require('three');
let nextId = 0; //counts # of players online
const clients = new Map(); // id -> ws
const players = new Map(); //stores player positions
const wss = new WebSocketServer({ port: 8080, host: '0.0.0.0' });
console.log('Server listening on port 8080');
const BOX_HALF = 5;      // your boxes are 10 wide, so half is 5
const RAY_LENGTH = 175;  // same number as `length` in spawnRay on the client



const geometry = new THREE.BoxGeometry(10, 10, 10);
const material1 = new THREE.MeshBasicMaterial({});
const material2 = new THREE.MeshBasicMaterial({});
const playerOneBox = new THREE.Mesh(geometry, material1);
const playerTwoBox = new THREE.Mesh(geometry, material2);
playerOneBox.position.y = 5;
playerOneBox.position.z = -250;
playerTwoBox.position.y = 5;
playerTwoBox.position.z = 250;
playerOneBox.updateMatrixWorld();
playerTwoBox.updateMatrixWorld();

const shootableObjects = [playerOneBox, playerTwoBox];

wss.on('connection', (ws) => {
  const id = (nextId++ % 2);
  clients.set(id,ws);
  players.set(id, { x: 0, y: 5, z: id === 0 ? -250 : 250 });
  console.log(`Player ${id} connected`);

  ws.send(JSON.stringify({type: 'init', id: id}));

  ws.on('message', (data) => {
    const parsed = JSON.parse(data.toString());
    if (parsed.type === 'pos') {
      players.get(id).x = parsed.x;
      if (id === 0) {
        playerOneBox.position.set(parsed.x, 5, -250);
        playerOneBox.updateMatrixWorld();
      } else if (id === 1) {
        playerTwoBox.position.set(parsed.x, 5, 250);
        playerTwoBox.updateMatrixWorld();
      }
    }
    else if (parsed.type === 'fire') {
      const player = players.get(id);
      player.shot = { p1: parsed.p1, p2: parsed.p2 };
      const p1 = new THREE.Vector3().copy(parsed.p1);
      const p2 = new THREE.Vector3().copy(parsed.p2);
      const raycaster = new THREE.Raycaster(p1, new THREE.Vector3().subVectors(p2, p1).normalize());
      const hits = raycaster.intersectObjects(shootableObjects); //To add a shootable object place it into this list.
      console.log(hits);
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