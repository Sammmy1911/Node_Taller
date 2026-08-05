import { Schema, model } from "mongoose"

export interface UserInput{
    name: string,
    email:string,
    password:string
}
export interface UserDocuments extends UserInput, Document{
    createAt: Date,
    updateAt: Date,
    deleteAt: Date
}


const userSchema = new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true, select: true}
},{timestamps: true, collection: "Users"});

export const UserModel = model<UserDocuments>("User",userSchema);