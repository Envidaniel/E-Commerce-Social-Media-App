import mongoose from "mongoose";


export const UserSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true,
    },
    email : {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    city: {
        type :String,
        required: true,
    },
    phone: {
        type: String,
        required: false
    },
    avatar: {
        type: String,
        required: false,
    }},{
        timestamps: true
    });

    export type UserDocument = mongoose.HydratedDocument<any>;

    export interface User {
        name: string;
        email: string;
        password: string;
        city: string;
        phone?: string;
        avatar?: string;
    }