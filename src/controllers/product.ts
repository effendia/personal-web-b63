import { Request, Response } from "express";
import { prisma } from "../connection/client"

export const getProduct = async (req:Request, res: Response)=> {
    try {
       const id = parseInt (req.params.id);
       const products = await prisma.product.findUnique({ where: { id }})
       res.status(200).json(products)
    }  catch (error) {
        res.status(500).json({error:"failed to fatch datas"})
    }
}
export const getProducts = async (req:Request, res: Response)=> {
    try {
       const products = await prisma.product.findMany()
       res.status(200).json(products)
    }  catch (error) {
        res.status(500).json({error:"failed to fatch datas"})
    }
}
export const createProduct = async (req:Request, res: Response)=> {
    try {
        const {name, price}= req.body
      const product = await prisma.product.create({
        data: { name, price : parseFloat(price)}
    })
    res.status(201).json(product)
    }  catch (error) {
        res.status(500).json({error:"failed to create product"})
    }
}

export const updateProduct = async (req:Request, res: Response)=> {
    const { id } = req.params
    const { name, price } = req.body
    
    try {
        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: { name, price: parseFloat(price)},
        })

        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({ error:"failed to update product"})
    }
}

export const deleteProduct = async (req:Request, res:Response)=> {
    try {
        const { id }= req.params
        await prisma.product.delete({
            where: { id: Number(id) },
        })

        res.status(200).json({ message: "Product deleted successfully"})
    } catch (error) {
        res.status(500).json({ error:"Failed to delete product"})
    }
}