const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(express.static("dist"));

let latestData = {};

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("phone-data", (data) => {
    latestData = data;
    io.emit("dashboard-data", latestData);
  });
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});