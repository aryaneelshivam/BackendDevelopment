const express = require('express');
const app = express();
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

let intervalId = null;
let isMessagingActive = false;

// Function to start sending messages every 2 seconds
const startAutoMessaging = () => {
    if (isMessagingActive) return;
    isMessagingActive = true;
    console.log("Auto-messaging started.");
    
    intervalId = setInterval(() => {
        const timestamp = new Date().toLocaleTimeString();
        const message = `[Server Pulse] Time is ${timestamp}`;
        // Broadcasting to all connected clients
        io.emit('chat message', { user: 'System', text: message });
    }, 2000);
};

// Function to stop sending messages
const stopAutoMessaging = () => {
    if (!isMessagingActive) return;
    isMessagingActive = false;
    clearInterval(intervalId);
    console.log("Auto-messaging stopped.");
};

io.on('connection', (socket) => { // When a client connects
    console.log('A user connected:', socket.id);

    // 1. Send/Receive messages between client and server
    socket.on('chat message', (msg) => {
        console.log(`Message from ${socket.id}: ${msg}`);
        
        // 2. Broadcast message to everyone (including sender)
        io.emit('chat message', { user: socket.id.substring(0, 5), text: msg });
    });

    // 3 & 4. Control Auto-messaging (Stop/Resume)
    socket.on('toggle-pulse', (action) => {
        if (action === 'start') {
            startAutoMessaging();
            io.emit('status-update', 'Auto-messaging: ACTIVE');
        } else if (action === 'stop') {
            stopAutoMessaging();
            io.emit('status-update', 'Auto-messaging: STOPPED');
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Socket.IO server running at http://localhost:${PORT}`);
});
