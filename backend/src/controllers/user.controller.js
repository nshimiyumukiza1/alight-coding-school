import { createUserService } from "../services/signup.service.js";
import { loginService } from "../services/login.service.js";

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
    const token = await loginService(email, password);
    res.json({ token: token });

  } catch (error) {
    res.status(401).json({ message: "Invalid Credentials" });
  }
}
