import mongoose from "mongoose";

const agentSchema = new mongoose.Schema({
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

const agentModel = mongoose.models.agent;

export default agentModel