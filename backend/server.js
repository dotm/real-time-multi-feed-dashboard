// server.js
const express = require('express')
const http = require('http')
const WebSocket = require('ws')
const { generateEvents } = require('./event-generator') // adjust path

const app = express()
const server = http.createServer(app)
const wss = new WebSocket.Server({ server })

// Serve a simple test route
app.get('/', (req, res) => {
  res.send('WebSocket server running')
})

// Broadcast function
function broadcast(data) {
  const message = JSON.stringify(data)
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message)
    }
  })
}

// When a client connects
wss.on('connection', (ws) => {
  console.log('Client connected')

  // Optional: send initial message
  ws.send(JSON.stringify({ type: 'connection', message: 'Welcome!' }))

  // Optional: handle messages from client
  ws.on('message', (msg) => {
    console.log('Received from client:', msg)
  })

  // When client disconnects
  ws.on('close', () => {
    console.log('Client disconnected')
  })
})

// Periodically send random events
setInterval(() => {
  const rand = Math.random()
  let payload

  if (rand < 0.2) {
    // 20% chance: undefined
    payload = undefined
  } else if (rand < 0.4) {
    // 20% chance: malformed object
    payload = {
      foo: 'bar',
      ts: 'not a number',
      invalidField: 123,
    }
  } else {
    // 60% chance: valid event
    payload = generateEvents(1)[0]
  }

  broadcast({ type: 'event', data: payload })
}, 2000)

const PORT = process.env.PORT || 4000
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
