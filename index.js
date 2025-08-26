// Load environment variables from .env file
require('dotenv').config()

// Import Express framework
const express = require('express')
const app = express()

// Port setup -> use .env PORT if available, else fallback to 3000
const port = process.env.PORT || 3000           

// ------------------- ROUTES -------------------

// Root route (http://localhost:3000/)
app.get('/', (req, res) => {
  // req = what client sends
  // res = what server responds with
  res.send('port checking! ✅')
})

// Login route (http://localhost:3000/login)
app.get('/login', (req, res) => {
  res.send("login successful 🔑")
})

// Example route with route parameter (http://localhost:3000/user/Jnaneswar)
app.get('/user/:name', (req, res) => {
  // req.params = values from the URL
  const userName = req.params.name  

  // Respond back with dynamic content
  res.send(`Hello ${userName}, welcome! 🙌`)
})

// ------------------- START SERVER -------------------

// Start server and listen on the chosen port
app.listen(port, () => {
  console.log(`✅ Example app listening on port ${port}`)
})
