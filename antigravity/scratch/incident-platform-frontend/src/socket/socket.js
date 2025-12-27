import { io } from 'socket.io-client';

// In development, the proxy in vite.config.js handles /socket.io
// In production, we might need the full URL if hosted separately
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, {
    autoConnect: false, // We will connect explicitly when the app initializes
});

export default socket;
