// Import express
const express = require("express");
const app = express();

// Sample data (simulating database)
const users = [
  { id: 1, name: "Sudarshan", email: "sudarshan@example.com" },
  { id: 2, name: "Aarav", email: "aarav@example.com" },
  { id: 3, name: "Meera", email: "meera@example.com" },
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Express Dynamic Routes Example!");
});

// Route to get all users
app.get("/users", (req, res) => {
  res.json(users);
});

// Dynamic route: fetch user by ID
app.get("/user/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (user) {
    res.json(user);
  } else {
    res.status(404).send("User not found!");
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
