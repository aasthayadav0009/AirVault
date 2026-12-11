const mongoose = require('mongoose')

const getHealth = (req, res) => {
  res.json({
    status: 'ok',
    message: 'AirVault API is running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected',
  })
}

module.exports = { getHealth }