import express from "express";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/user.route.js";
import { createAdminAccount } from "./scripts/admin.js";
import bodyParser from "body-parser";
import cors from "cors";
import multer from "multer";
import { createApplication, getAllApplications, getApplication, getUserApplication, updateApplication } from "./controllers/application.controller.js";
import { authenticateToken } from "./utils/authMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.resolve(__dirname, "../../frontend/public/applications");

    import("fs").then(fs => {
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }
      cb(null, uploadPath);
    }).catch(err => cb(err, null));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now();
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

app.use(bodyParser.json());
app.use(cors());

createAdminAccount();
app.use("/user", userRouter);

app.post(
  "/api/applications",
  upload.fields([
    { name: "cv", maxCount: 1 },
    { name: "certificate", maxCount: 1 },
  ]),
  createApplication
);

app.get("/api/applications", getAllApplications);

app.get("/api/applications/:id", authenticateToken, getApplication);

app.get("/api/user/application/:id", authenticateToken, getUserApplication);

app.put("/api/applications/:id", authenticateToken, updateApplication);

app.listen(PORT, async () => {
  await connectDB();
  console.log(`server started at http://localhost:${PORT}`);
});
