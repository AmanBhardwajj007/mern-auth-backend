import mongoose from "mongoose";

    let isConnected = false;

const connectDB = async () => {

    // mongoose.connection.on('connected', () => console.log("Database connected"))

    // await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`)

    if (isConnected) return;

    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`);
        isConnected = true;
        console.log("=> MongoDB connected");
    } catch (error) {
        console.error("=> MongoDB connection error:", error);
    }
    };



export default connectDB;