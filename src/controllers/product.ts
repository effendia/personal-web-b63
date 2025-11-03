import { Request, Response } from "express";
import { Product, products } from "../models/product";

export const getProduct = (req:Request, res:Response) => {
    res.json(products)
 }
export const getProductById = (req:Request, res:Response) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

if (!product) {
    return res.status(404).json({ message: "product tidak ditemukan"})
}

   res.json(product)
}

export const createProduct = (req:Request, res:Response) => {
    const { name, price, description, stock } = req.body;

    if (!name || typeof price !== "number") {
        return res. status(400).json ({ message: " nama & price wajib diisi"})
    }

    const newProduct: Product ={
        id: products.length + 1,
        name,
        price,
        description,
        stock:stock ?? 0
    }

    products.push(newProduct)
    res.status(201).json(newProduct)
 }

 export const deleteProduct = (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const index = products.findIndex((p) =>p.id === id);
if (index === -1) {
    return res.status(404).json({ message: " Product tidak di temukan"})
} 
  const remove = products.splice(index, 1)[0]
  res.json({ messege: "Product berhasil dihapus", remove})
 }