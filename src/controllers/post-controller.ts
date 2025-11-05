import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
        include: {
            user: true,
        }
    })

    res.json(posts)
  }catch (error) {
    res.status(500).json({
      message: "server error",
      error,
    })
}
}
export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, userId } = req.body

    const newPost = await prisma.post.create({
      data: {title,content,userId,},
    })

    res.status(201).json(newPost)
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error,
    })
  }
}


export const updatePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { title, content } = req.body

    const updatedPost = await prisma.post.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        content,
      },
    })

    res.json(updatedPost)
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error,
    })
  }
}


export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    await prisma.post.delete({
      where: {
        id: Number(id),
      },
    })

    res.json({
      message: "post deleted",
      id,
    })
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error,
    })
  }
}
