"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Middleware = Middleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("./config");
function Middleware(req, res, next) {
    console.log("hii");
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ msg: "Auth header not found or malformed" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.JWT_SECRET);
        if (!decoded || typeof decoded !== "object" || typeof decoded.userId !== "number") {
            return res.status(403).json({ msg: "Unauthorized: Invalid token payload" });
        }
        req.userId = decoded.userId;
        next();
    }
    catch (err) {
        return res.status(403).json({ msg: "Invalid or expired token" });
    }
}
exports.default = Middleware;
