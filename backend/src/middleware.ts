import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "./config";

interface AuthRequest extends Request {
  userId?: number;
}

export function Middleware(req: AuthRequest, res: Response, next: NextFunction) {
    console.log("hii");
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Auth header not found or malformed" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    if (!decoded || typeof decoded !== "object" || typeof decoded.userId !== "number") {
      return res.status(403).json({ msg: "Unauthorized: Invalid token payload" });
    }

    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(403).json({ msg: "Invalid or expired token" });
  }
}

export default Middleware;
