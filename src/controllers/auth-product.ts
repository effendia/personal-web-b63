import { Request, Response } from "express";
import { createProduct, getProducts, updateProduct, deleteProduct } from "../services/auth-product";
import { productSchema } from "../validation/auth-product";


export async function create(req: Request, res: Response) {
  try {
    // validation
    const { error } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const product = await createProduct(req.body);

    res.status(201).json({
      message: "Product created",
      data: product,
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}

export async function findAll(req: Request, res: Response) {
  try {
    const products = await getProducts();

    res.status(200).json({
      message: "Success",
      data: products,
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}

export async function update(req: Request, res: Response) {
  try {
    // ✅ validation
    const { error } = productSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const id = Number(req.params.id);

    const product = await updateProduct(id, req.body);

    res.status(200).json({
      message: "Product updated",
      data: product,
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}

export async function remove(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const product = await deleteProduct(id);

    res.status(200).json({
      message: "Product deleted",
      data: product,
    });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}