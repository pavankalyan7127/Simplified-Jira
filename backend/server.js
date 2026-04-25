import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js"

dotenv.config();
const app=express()

// middleware 
app.use(cors());

app.use(express.json());

const PORT=process.env.PORT;


async function start(){
    await connectDB(process.env.MONGODB_URI)

    app.listen(PORT, ()=>{
    console.log("server is running")
    })
}
start()
