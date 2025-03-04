import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";

export const loginService = async (email, password) =>{
    try {
        const existingUser = await User.findOne({email})
        if(!existingUser){
            throw new Error("User not found");
        }
        const isPasswordValid = bcrypt.compare(password, existingUser.password);
        if(!isPasswordValid){
            throw new Error("Invalid password");
        }
        const token = generateToken(existingUser);
        return token;
        
    } catch (error) {
        throw new Error("invalid credentials");   
    }
};

