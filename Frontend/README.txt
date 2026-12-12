Hello!
To run the game the server must be running. We used node for our server needs. 
You also need your IPV4 Address. You can get this by running ipconfig in any terminal. 
const ws = new WebSocket('ws://placeholder:8080'); should be const ws = new WebSocket('ws://yourip4Address:8080');
Launch the server, then launch gameEngine2.html
Press start on the first instance of the game engine that runs.
Movement is controlled with the A/D keys.
Shooting is controlled by pressing mouse 1. The bullet leaves from the gun not the camera so some shots may appear funky in practice.
Each player starts with and has a max of 6 bullets. Press R to reload a singular bullet (must have less than 6 to reload).
Headshots are one shots. Body shots do 50% health damage. Leg shots do 25% health damage. 

To run the server:
1. Open a terminal
2. type ipconfig and hit enter
3. replace const ws = new WebSocket('ws://placeholder:8080'); with ws = new WebSocket('ws://youripv4Address:8080'); (placeholder-->youripv4address)
4. Navigate to the backend directory. A terminal opened in vscode will start in the project folder, so CD Backend should work
5. Run node server.js
6. Launch the game from code-runner's integrated browser. 
7. Press start game on the first game instance you selected.
8. Enjoy!
