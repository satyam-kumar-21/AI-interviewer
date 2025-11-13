import mongoose from "mongoose";

const connectDB = async() => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("Missing MONGO_URI in environment variables");
        }

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000, // avoid hanging
        });

        console.log(`✅ MongoDB connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);

    }
};

export default connectDB;