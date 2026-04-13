const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "http://175.1.1.177:5173",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);
    socket.on("join-astrologer", (astrologerId) => {
      socket.join(astrologerId);
      console.log("🧑‍🔮 Astrologer joined room:", astrologerId);
    });

  });

  return io;
};

// 👉 used in controllers
const getIO = () => {
  if (!io) throw new Error("Socket not initialized");
  return io;
};





const socketEvents = {
  callAccepted: (call) => {
    getIO()
      .to(call.caller.toString())
      .emit("call-accepted", {
        callId: call._id,
        channelName: call.channelName,
      });
  },

  incomingCall: (receiverId, data) => {
    getIO()
      .to(receiverId)
      .emit("incoming-call", data);
  },
};

module.exports = { initSocket, socketEvents };