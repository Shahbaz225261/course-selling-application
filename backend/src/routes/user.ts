import express from "express";
import { PrismaClient } from "@prisma/client";
const router = express.Router();
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config";
import Middleware from "../middleware";
router.use(express.json());

const client = new PrismaClient();

router.post("/signup",async (req, res) => {
 
  const {name,email,password} = req.body;
  const existingUser  = await client.user.findFirst({
    where:{
      email:email,
    }
  })
  if (existingUser) return res.status(400).json({ msg: "User already exists" });
  const hashedPassword = await bcrypt.hash(password,16);
  const newUser = await client.user.create({
    data:{
      name:name,
      email:email,
      password:hashedPassword
    }
  })
  console.log("user: "+ newUser);
  res.json({
    msg:"user signed up successfully",
  })
});


router.post("/signin",async (req,res)=>{
  const {email,password} = req.body;
  const userExist = await client.user.findFirst({
    where:{
      email,
    }
  })
  if(!userExist) res.json({msg:"user do not exist"})

  if(userExist?.password){
    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });
  }
  else{
    res.json({
      msg:"systum error",
    })
  }
  
  const token = jwt.sign({ userId: userExist?.id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ msg: "Login successful", token });

})

router.get("/me",Middleware,async (req,res)=>{
  const userId = (req as any).userId;

  try {
    const user = await client.user.findUnique({
      where: { id: userId },
    });

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err });
  }
})

export default router;