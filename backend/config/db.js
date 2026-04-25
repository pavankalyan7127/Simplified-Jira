import mongoose from "mongoose";

export async function connectDB(uri){
    try{
        if(!uri) throw new Error("Missing MONGO_URI");

        await mongoose.connect(uri, {
            dbName:"Simplified Jira"
        })

        console.log("DB CONNECTED")

    }
    catch(err){
        console.log("MONGO ERROR", err.message);
        process.exit(1);
    }
}
