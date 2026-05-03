const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/popo";

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("mongodb connected");
    } catch (error) {
        console.log("mongodb connection error", error.message);
    }
}

module.exports = connectDB;
