const express = require('express');
const app = express();
const PORT = 3000;
const users = {
  101: { name: "Sudarshan", age: 21},
  102: { name: "Sakshi", age: 20 },
  103: { name: "Karna", age: 10 }
};
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  if (users[userId]) {
    res.send(`User Found → Name: ${users[userId].name}, Age: ${users[userId].age}`);
  } else {
    res.send(`User with ID ${userId} not found`);
  }
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
// Default route
app.get('/', (req, res) => {
  res.send('Welcome! Try visiting /user/101 or /user/102');
});
