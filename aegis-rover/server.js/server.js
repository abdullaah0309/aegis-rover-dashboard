const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  maxHttpBufferSize: 1e8,
});

app.use(express.static("dist"));

let latestData = {
  battery: null,
  charging: null,
  cameraFrame: null,
  connected: false,
};

io.on("connection", (socket) => {
  console.log("Device connected:", socket.id);

  socket.on("phone-data", (data) => {
    latestData = {
      ...latestData,
      ...data,
      connected: true,
    };

    io.emit("dashboard-data", latestData);
  });

  socket.on("disconnect", () => {
    latestData.connected = false;
    io.emit("dashboard-data", latestData);
  });
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Aegis Rover server running on http://localhost:3000");
});