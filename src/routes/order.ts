import express from "express"
import { getOrders,getOrderById, createOrder, deleteOrder } from "../controllers/order"

const router = express.Router()

router.get("/", getOrders)
router.get("/:id",getOrderById)
router.post("/",createOrder)
router.delete("/:id",deleteOrder)

export default router