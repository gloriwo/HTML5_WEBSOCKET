const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server started on ws://localhost:8080');

wss.on('connection', function connection(ws) {
    console.log('Client connected');

    ws.on('message', function incoming(message) {
        console.log('Received: %s', message);

        // Echo back the message to the client
        ws.send(`Echo: ${message}`);
    });

    ws.on('close', function() {
        console.log('Client disconnected');
    });
});
