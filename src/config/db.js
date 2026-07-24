import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGOURL);
        console.log("mongoose connected ");
        
    } catch (err) {
        console.error("Error connecting to MongoDB:", err.message);
    }
}
export default connectDB;
