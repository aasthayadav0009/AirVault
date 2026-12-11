let mongoose = require("mongoose");
require("dotenv").config();
let url = process.env.MONGODB_URL;
const connectDB = async () => {
    try {
        await mongoose.connect(url);
        console.log('DB connected...');
    } catch (e) {
        console.log('MongoDB connection failed:', e.message);
        process.exit(1)
    }
}
module.exports = { connectDB };