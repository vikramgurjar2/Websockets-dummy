const http = require("http");

const express = require("express");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);

/// Socket.io connection handling
io.on("connection", (socket) => {
  socket.on("user-message", (msg) => {
    io.emit("message", msg + " (from server)");
  });
});

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

server.listen(3000, () => {
  console.log("Server is listening on port 3000" + " http://localhost:3000");
});
