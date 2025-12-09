const mongoose = require('mongoose');

const connectDB = async () => {
    try{
        const connection = await mongoose.connect(
            process.env.MONGO_URL
        );
        console.log("MongoDB connected");
    } catch (err) {
        console.error("MongoDB connection failes",err.message);
    }
}

module.exports = connectDB;