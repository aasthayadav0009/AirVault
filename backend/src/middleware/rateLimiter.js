const rateLimit = require('express-rate-limit')

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minute
  limit: 100,
  message: { message: 'Too many requests, please try again later.' },
})

module.exports = rateLimiter