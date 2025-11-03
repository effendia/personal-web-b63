import { Request, Response } from "express"
import { orders,  Order, getNextOrderId } from "../models/order"

export const getOrders = (req:Request, res:Response) => {
    return res.status(200).json(orders)
}

export const getOrderById = (req: Request, res: Response) => {
    const { id } = req.params
    const order = orders.find(o => o.id === Number(id))

    if (!order) {
        return res.status(404).json({ message: "Order tidak di temukan" })
    }

    return res.status(200).json(order)
}

export const createOrder = (req:Request, res:Response) => {
    const { productId, quantity } = req.body

    if (!productId || !quantity) {
        return res.status(400).json({ message: "productId & quantity is required" })
    }

    const newOrder: Order = {
        id: getNextOrderId(),
        productId,
        quantity,
        createdAt: new Date()
    }

    orders.push(newOrder)

    return res.status(201).json(newOrder)
}

export const deleteOrder = (req: Request, res: Response) => {
    const { id } = req.params

    const index = orders.findIndex(order => order.id === Number(id))
    if (index === -1) {
        return res.status(404).json({ message: "Order not found" })
    }

    orders.splice(index, 1)

    return res.status(200).json({ message: "Order deleted" })
}
