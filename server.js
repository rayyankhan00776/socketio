// Import required packages
import express from "express";
import http from "http";
import { Server } from "socket.io";
// Create express app
const app = express();
// Create HTTP server
const server = http.createServer(app);
// Attach socket.io to server
const io = new Server(server);
// Serve static files from public folder
app.use(express.static("public"));
// Socket Connection
io.on("connection", (socket) => {
  console.log("A user connected");
  // Listen for message from frontend
  socket.on("chat message", (data) => {
  console.log(data);
  // Send data to all users
  io.emit("chat message", data);
});
  // Disconnect event
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// Start server
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});