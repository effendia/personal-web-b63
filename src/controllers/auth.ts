import { Request, Response } from "express";
import { registerUser } from "../services/auth";
import { registerSchema } from "../validation/auth";

export async function register(req: Request, res: Response) {
  try {
    // Validasi body
    const { error } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const user = await registerUser(req.body);

    res.status(201).json({
      message: "Register success",
      data: user,
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}
