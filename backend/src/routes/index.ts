import express from "express";
const router = express.Router();

import userRouter from "./user";
import courseRouter from "./courses";
import purchaseRouter from "./purchase";



router.use('/users',userRouter);
router.use('/course',courseRouter);
router.use('/purchase',purchaseRouter);

export default router;
