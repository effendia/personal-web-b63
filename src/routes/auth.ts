import { Request, Response } from "express";
import express from "express";
import { authenticate } from "../middlewers/auth";


const router = express.Router()
 
router.get("/me"),authenticate, (req:Request, res:Response) => {
    res.json ({ message: "Protected route"})


}

export default router