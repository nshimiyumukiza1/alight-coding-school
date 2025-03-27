import express from"express";
import { createUser, login, getUsers, refreshToken } from "../controllers/user.controller.js";
import { authenticateToken } from "../utils/authMiddleware.js";
import { userAccountRule, validationRule } from "../midleware/validation.js";

const router = express.Router();

router.post("/register",userAccountRule(), validationRule, createUser);
router.post("/login",login);
router.post("/refresh-token",refreshToken);
router.get("/users/", authenticateToken, getUsers);

export default router;
