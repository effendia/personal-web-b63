import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    let filters: any = {};
    
    if (category) {
      filters = {
        category: {
          name: category as string,
        },
      };
    }

    const posts = await prisma.post.findMany({
      where: filters,
      include: {
        category: true,
        _count: {
          select: { comments: true },
        },
      },
    });

    return res.status(200).json({
      message: "success get posts",
      data: posts,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const getPostComments = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { limit, offset } = req.query;

    const comments = await prisma.comment.findMany({
      where: {
        postId: Number(id),
      },
      take: Number(limit) || undefined,
      skip: Number(offset) || undefined,
    });

    return res.status(200).json({
      message: "success get comments",
      data: comments,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
