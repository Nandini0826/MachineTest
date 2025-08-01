import validator from "validator";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import agentModel from '../models/agentModel'


const createtoken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET)
}

const loginagent = async (req, res) => {

    try {
        const { email, password } = req.body;
        const user = await agentModel.findOne({ email, phone });

        if (!user)
        {
            return res.json({ success: false, message: "User doesn't exists" })       
        }
        const isMatch = await bcrypt.compare(password, user.password)

        if (isMatch) {
            const token = createtoken(user._id)
            res.json({success: true, message: "User Logged in successfully", token})
        }
        else {
            res.json({success: false, message:"Invalid Credentials"})
        }
    }
    catch (error) {
        console.log(error);
        res.json({ sucess: false, message:error.message })
    }
}

export loginagent;
