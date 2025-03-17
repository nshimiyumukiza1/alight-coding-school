import express from"express";
import { createUser, login, getUsers, refreshToken } from "../controllers/user.controller.js";
import { authenticateToken } from "../utils/authMiddleware.js";

const router = express.Router();

router.post("/register", createUser);
router.post("/login",login);
router.post("/refresh-token",refreshToken);
router.get("/users/", authenticateToken, getUsers);

export default router;
