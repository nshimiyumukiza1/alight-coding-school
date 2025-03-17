import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";
import { verifyToken } from "../utils/authMiddleware.js";

export const loginService = async (email, password) => {
	try {
		const existingUser = await User.findOne({ email });
		if (!existingUser) {
			throw new Error("User not found");
		}
		const isPasswordValid = bcrypt.compare(password, existingUser.password);
		if (!isPasswordValid) {
			throw new Error("Invalid password");
		}
		const token = generateToken(existingUser);
		return{ token, existingUser};
	} catch (error) {
		throw new Error("invalid credentials");
	}
};

export const refreshTokenService = async (oldToken) => {
	try {
		const decodedToken = verifyToken(oldToken);
		const user = User.findById(decodedToken._id);
		if (!user) throw new Error("User not found.");
		const newToken = generateToken(user);
		return newToken;
	} catch (error) {
		throw new Error("Invalid Token");
	}
};
