const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');
require('dotenv').config();

// Connect to Database
connectDB();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PATCH", "DELETE"]
    }
});

const socketHandler = require('./sockets/socketHandler');

// Attach io to app for easy access
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Initialize Socket.IO handlers
socketHandler(io);

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = { server, io };
