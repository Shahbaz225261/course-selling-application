import express from "express"
const app = express();
app.use(express.json());

import userRouter from "./routes/index";
app.use('/api/v1',userRouter);

app.listen(4000);