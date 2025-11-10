import { Request, Response } from "express"
import { prisma } from "../prisma/client"

export const getProducts = async (req: Request, res: Response) => {
  const { sortBy, order, minPrice, maxPrice, limit, offset } = req.query

  // Build filter
  const filters: any = {}

  if (minPrice) {
    filters.price = { gte: parseFloat(minPrice as string) }
  }

  if (maxPrice) {
    filters.price = {
      ...(filters.price || {}),
      lte: parseFloat(maxPrice as string),
    }
  }

  try {
    const products = await prisma.product.findMany({
      where: filters,
      orderBy: sortBy
        ? { [sortBy as string]: order || "asc" }
        : undefined,
      take: limit ? Number(limit) : undefined,
      skip: offset ? Number(offset) : undefined,
    })

    const total = await prisma.product.count({
      where: filters,
    })

    res.json({ data: products, total })

  } catch (error) {
    console.log(error)
    res.status(500).json({ error: "failed to fetch data" })
  }
}
