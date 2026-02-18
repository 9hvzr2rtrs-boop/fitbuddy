import { createServer } from 'http';
import { Server } from 'socket.io';

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
  socket.on('join-room', (roomId: string) => socket.join(roomId));
  socket.on('chat-message', ({ roomId, payload }) => io.to(roomId).emit('chat-message', payload));
  socket.on('activity-live', ({ activityId, payload }) => io.emit(`activity-${activityId}`, payload));
});

httpServer.listen(4001, () => {
  console.log('Realtime service running on :4001');
});
