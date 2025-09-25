import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    
    firstname: {
        type: String,
        required: true,
        unique: true
    },
    lastname: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        default: 0
    }
})

export const User = mongoose.model('User', userSchema);