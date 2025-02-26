import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/user.route.js";
import { createAdminAccount } from "./scripts/admin.js";
import bodyParser from "body-parser";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;
app.use(bodyParser.json());
app.use(cors());

createAdminAccount();
app.use("/user", userRouter);

app.listen(PORT, async () => {
  await connectDB();
  console.log(`server started at http://localhost:${PORT}`);
});
