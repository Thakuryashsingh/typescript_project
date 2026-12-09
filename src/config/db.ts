import mongoose from "mongoose";
import ENV from "./env.js";


export async function connectToDB(): Promise<void | never> {
    try{
        await mongoose.connect(ENV.MONGO_URI)
        console.log("DataBase connected successfully...");
        
    } catch(error){
        console.error("Fail to connect DataBase", error)
        process.exit(1)
    }
}