const express = require('express')
const {  Signup, Signin } = require('../controllers/auth.controller')

const router = express.Router()

router.post('/signup', Signup)
router.post('/signin', Signin)

module.exports = router