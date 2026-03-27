import mongoose from "mongoose";
import { DB_URL, NODE_ENV } from "../config/env.js";

if(!DB_URL){
    throw new Error("Please define Mongo dB URI in environment variable in .env.<develop/production> ");
    //throw new Error(`Please define Mongo dB URI in environment variable in .env.${NODE_ENV}.local `);
}

const connectToDatabase = async()=>{
    try{
        await mongoose.connect(DB_URL);
        console.log(`Connected to database in ${NODE_ENV} mode`);
        
    }catch(err){
        console.log(err);
        process.exit(1);
    }
}

export {connectToDatabase};