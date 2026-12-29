const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/user')

// ---------- REGISTER ----------
const Signup = async (req, res) => {
    try {
        const { name, email, password } = req.body

        // 1. Sab fields aayi hain ya nahi
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' })
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ message: 'Enter a valid email address' })
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' })
        }

        // 2. Email pehle se to nahi hai
        const cleanEmail = email.trim().toLowerCase()
        const oldUser = await User.findOne({ email: cleanEmail })
        if (oldUser) {
            return res.status(409).json({ message: 'Email is already registered' })
        }

        // 3. Password hash karo aur user save karo
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email: cleanEmail,
            password: hashedPassword,
        })

        // 4. Jawab bhejo (password nahi bhejna)
        res.status(201).json({
            message: 'Registered successfully',
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// ---------- LOGIN ----------
const Signin = async (req, res) => {
    try {
        const { email, password } = req.body

        // 1. Fields aayi hain ya nahi
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' })
        }

        // 2. User dhundho
        const user = await User.findOne({ email: email.trim().toLowerCase() })
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        // 3. Password match karo
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        // 4. Token banao (7 din chalega)
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '7d' }
        )

        // 5. Token aur user ka data bhejo
        res.json({
            message: 'Login successful',
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

module.exports = { Signup, Signin }