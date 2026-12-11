require('dotenv').config()
const app = require('./app')
const { connectDB } = require('./config/connection')

let port = process.env.PORT || 8000;

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`)
    })
})