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
Crosscomputer gameplay requires two wireless connections on the same network. The student wifi connection on campus blocks the connection to and from an ethernet connection.

To run the server:
1. Open a terminal
2. type ipconfig and hit enter
3. replace const ws = new WebSocket('ws://placeholder:8080'); with ws = new WebSocket('ws://youripv4Address:8080'); (placeholder-->youripv4address)
4. Navigate to the backend directory. A terminal opened in vscode will start in the project folder, so CD Backend should work
5. Run node server.js
6. Launch the game from code-runner's integrated browser. 
7. Press start game on the first game instance you selected.
8. Enjoy!

If you want to run the file in a browser:
1. type ipconfig (or ipconfig getifaddr en0 on mac) and hit enter
2. Copy your ipv4 address
3. Navigate to the primary file folder (../ThomasLivengoodFiske_3210_Final_Project/)
4. Run this command npx.cmd http-server -p 8000 -c-1 (or npx http-server -p 8000 on mac)
5. Run the server as outlined in the instructions above.
6. Navigate to your browser of choice and enter this url: http://placeholder:8000/Frontend/gameEngine.html
7. Placeholder should be replaced with your computer's ipv4 address. 
8. Enjoy the game as outlined above. 

Additional Way to run in browser
1. Navigate to project directory in a terminal.
2. Run npx.cmd http-server -p 8000 -c-1
3. http://localhost:8000/Frontend/gameEngine.html navigate to this url in a browser of your choice
