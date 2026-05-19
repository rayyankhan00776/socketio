// Connect to socket server
const socket = io();

// Ask user name using popup
const username = prompt("Enter your name");

// Get elements
const input = document.getElementById("messageInput");
const button = document.getElementById("sendBtn");
const messages = document.getElementById("messages");


// Send message
button.addEventListener("click", () => {

  const message = input.value;

  // Prevent empty messages
  if (message.trim() === "") return;

  // Send username + message to server
  socket.emit("chat message", {
    user: username,
    text: message
  });

  // Clear input
  input.value = "";
});


// Receive message from server
socket.on("chat message", (data) => {

  // Create list item
  const li = document.createElement("li");

  // Show username and message
  li.innerHTML = `<strong>${data.user}:</strong> ${data.text}`;

  // Add message to chat
  messages.appendChild(li);
});