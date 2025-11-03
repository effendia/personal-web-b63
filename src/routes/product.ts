import express from "express"
import { getProduct, getProductById,createProduct,deleteProduct } from "../controllers/product"

const router = express.Router()

router.get("/", getProduct)
router.get("/:id", getProductById)
router.post("/", createProduct)
router.delete("/:id", deleteProduct)



export default router