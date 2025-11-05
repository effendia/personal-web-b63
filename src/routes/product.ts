import express from "express"
import { getProducts, getProduct,createProduct,updateProduct, deleteProduct } from "../controllers/product"

const router = express.Router()

router.get("/products", getProducts)
router.get("/product/:id", getProduct)
router.post("/products", createProduct)
router.put("/products/:id", updateProduct)
router.delete("/products/:id", deleteProduct)

export default router