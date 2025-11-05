import { Request, Response } from "express";
import { prisma }  from "../connection/client";

export const getUsers = async (req:Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            include: { posts: true}
        })
        return res.json({ message:"get all succes", data: users
        })
    }catch (error) {
        return res.status(500).json ({message:"server error", error})
    }

}
export const createUser = async (req:Request, res: Response) => {
    try {
        const { name, email } = req.body

        const newUser = await prisma.user.create({
            data: { name, email }
        })

        return res.status(201).json({ message:"get all succes", data: newUser
        })
    }catch (error) {
      
       return res.status(500).json ({message:"server error", error})
    }

}

export const updateUser = async (req: Request, res: Response) => {
    try{
        const id = Number (req.params.id)
        const { name, email } = req.body

        const updated = await prisma.user.update({
            where: { id },
            data: { name, email}
        })

        return res.json({ mesaage: " Update user success", data: updated})
    }catch ( error ) {
        return res.status(500).json ({message:"server error", error})
    }
}
export const deleteUser = async (req: Request, res: Response) => {
    try{
        const id = Number (req.params.id)

        await prisma.user.delete({
            where: { id },
        })

        return res.json({ mesaage: " delete user success"})
    }catch ( error ) {
        return res.status(500).json ({message:"server error", error})
    }
}
