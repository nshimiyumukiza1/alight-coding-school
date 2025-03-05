import jwt from "jsonwebtoken";
import { secretKey } from "../config/jwt.js";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if(!authHeader) {
    return res.status(401).json({ message: "Unauthorized: Missing Token" });
  }

  const [bearer, token] = authHeader.split(" ");
  if(bearer !== "Bearer" || !token) {
    return res.status(401).json({ message: "Unauthorized: Invalid Token Format" });
  }

  jwt.verify(token, secretKey, (err, user) => {
    if(err) {
      return res.status(403).json({ message: "Forbidden: Invalid Token" });
    }
    req.user = user;
    next();
  })
}

export const verifyToken = token => {
  return jwt.verify(token, secretKey);
}
