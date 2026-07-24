import express from 'express';
import dotenv from 'dotenv';
dotenv.config();


import connectDB from './src/config/db.js';

const app = express();
const PORT = process.env.PORT || 5000; 
// connect to MongoDB
connectDB();

app.get('/' , (req,res)=>{
    res.send("api is running");
})

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})
