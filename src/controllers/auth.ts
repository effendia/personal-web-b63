import { Request, Response } from "express";
import { registerUser } from "../services/auth";
import { loginSchema,registerSchema } from "../validation/auth";

export async function handleRegister (req: Request, res: Response) {
    try {
        const { error } = registerSchema.validate(req.body)
        if(error) {
            res.status(400).json ({ message: error.message})
            return
        }

        const { email, password } = req.body 
        const user = await registerUser(email, password)
        res.status(201).json({ message: " user registered", user})
    } catch (err: any) {
        res.status(400).json({ message: err.message})
        
    }
}