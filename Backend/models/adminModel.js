import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    name: {
        type: String, required: true
    },
    
    email: {
        type: String, required: true, unique: true
    },
    password: {
        type: String, required: true
    },

    phone: {
        type: Number, required: true, unique: true
    }
}, { minimize: false })

const adminModel = mongoose.models.admin;

export default adminModel