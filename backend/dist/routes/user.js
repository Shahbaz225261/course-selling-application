"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const client_1 = require("@prisma/client");
const router = express_1.default.Router();
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const middleware_1 = __importDefault(require("../middleware"));
router.use(express_1.default.json());
const client = new client_1.PrismaClient();
router.post("/signup", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email, password } = req.body;
    const existingUser = yield client.user.findFirst({
        where: {
            email: email,
        }
    });
    if (existingUser)
        return res.status(400).json({ msg: "User already exists" });
    const hashedPassword = yield bcrypt_1.default.hash(password, 16);
    const newUser = yield client.user.create({
        data: {
            name: name,
            email: email,
            password: hashedPassword
        }
    });
    console.log("user: " + newUser);
    res.json({
        msg: "user signed up successfully",
    });
}));
router.post("/signin", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    const userExist = yield client.user.findFirst({
        where: {
            email,
        }
    });
    if (!userExist)
        res.json({ msg: "user do not exist" });
    if (userExist === null || userExist === void 0 ? void 0 : userExist.password) {
        const isMatch = yield bcrypt_1.default.compare(password, userExist.password);
        if (!isMatch)
            return res.status(400).json({ msg: "Invalid credentials" });
    }
    else {
        res.json({
            msg: "systum error",
        });
    }
    const token = jsonwebtoken_1.default.sign({ userId: userExist === null || userExist === void 0 ? void 0 : userExist.id }, config_1.JWT_SECRET, { expiresIn: "7d" });
    res.json({ msg: "Login successful", token });
}));
router.get("/me", middleware_1.default, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.userId;
    try {
        const user = yield client.user.findUnique({
            where: { id: userId },
        });
        if (!user)
            return res.status(404).json({ msg: "User not found" });
        res.json({ user });
    }
    catch (err) {
        res.status(500).json({ msg: "Server error", error: err });
    }
}));
exports.default = router;
