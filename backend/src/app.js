const express = require('express')
const cors = require('cors')
const rateLimiter = require('./middleware/rateLimiter')
const healthRoutes = require('./routes/health.routes')

const app = express()

app.use(cors({
    origin: ["http://localhost:5173/", "http://localhost:5174/", "http://localhost:3000/", "http://localhost:3001/"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
})) // abhi sab allowed, deploy se pehle sirf apne frontend ke links allow karenge
app.use(express.json())
app.use(rateLimiter)

app.use('/api/health', healthRoutes);

module.exports = app