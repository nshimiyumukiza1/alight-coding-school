import { createUserService } from "../services/signup.service.js";
import {
  loginService,
  refreshTokenService,
} from "../services/login.service.js";
import { getUsersService } from "../services/user.service.js";

export const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const user = await createUserService(userData);
    res.status(201).json({ user: user, message: "User created successfully." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { token, existingUser } = await loginService(email, password);
    res.json({ token, existingUser });
  } catch (error) {
    res.status(401).json({ message: "Invalid Credentials" });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await getUsersService();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { token } = req.body;
    const newToken = await refreshTokenService(token);
    res.json({ newToken: newToken });
  } catch (error) {
    res.status(401).json({ message: "Invalid Token" });
  }
};
