// We will export a function that takes the raw HTTP server as an argument.
// Backend Member A will pass their server into this function when they start the app.
const socketIo = require('socket.io');

const configureSocket = (server) => {
  const io = socketIo(server, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Vite default port
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected to socket: ${socket.id}`);

    // 1. User joins their own personal room using their database User ID
    // The frontend must emit this event immediately after a successful login
    socket.on('setup', (userData) => {
      socket.join(userData._id);
      socket.emit('connected');
      console.log(`User ${userData.name} joined personal room: ${userData._id}`);
    });

    // 2. Handle joining a specific chat room (optional, for "typing..." indicators)
    socket.on('join chat', (room) => {
      socket.join(room);
      console.log(`User joined room: ${room}`);
    });

    // 3. Handle sending and receiving messages
    socket.on('new message', (newMessageRecieved) => {
      let chat = newMessageRecieved; // Should contain the sender and receiver details

      if (!chat.receiver) {
        return console.log('chat.receiver not defined in the message object');
      }

      // If the message is somehow sent to the user themselves, do nothing
      if (chat.sender._id === chat.receiver) return;

      // Emit the message DIRECTLY to the receiver's personal room
      socket.in(chat.receiver).emit('message received', newMessageRecieved);
    });

    // 4. Handle disconnection to free up server memory
    socket.on('disconnect', () => {
      console.log('USER DISCONNECTED');
      // socket.leaveAll() is handled automatically by socket.io upon disconnect
    });
  });

  return io;
};

module.exports = configureSocket;