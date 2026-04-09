import mongoose from "mongoose";

let isConnected = false;

async function connectDB() {
    if (isConnected) {
        console.log("Already connected to MongoDB");
        return;
    }
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to MongoDB successfully");
        isConnected = db.connections[0].readyState === 1;
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;

    }
}

export default connectDB;
