import mongoose from "mongoose";
import { error } from "node:console";
process.loadEnvFile
const connectionString: string = process.env.MONGO_URL || "";
export const db= mongoose.connect(connectionString).then(()=>
    console.log("Connected to Mongo DB")).catch((error)=>
    console.log(error))
