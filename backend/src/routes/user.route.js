import express from"express";
import { createUser } from "../contorollers/user.controller.js";

const router = express.Router();

router.post("/register", createUser);

export default router;
