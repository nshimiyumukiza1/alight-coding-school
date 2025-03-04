import express from"express";
import { createUser, login, getUsers } from "../controllers/user.controller.js";
import { authenticateToken } from "../utils/authMiddleware.js";

const router = express.Router();

router.post("/register", createUser);
router.post("/login",login);
router.get("/users", authenticateToken, getUsers);

export default router;
