"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
const user_1 = __importDefault(require("./user"));
const courses_1 = __importDefault(require("./courses"));
const purchase_1 = __importDefault(require("./purchase"));
router.use('/users', user_1.default);
router.use('/course', courses_1.default);
router.use('/purchase', purchase_1.default);
exports.default = router;
