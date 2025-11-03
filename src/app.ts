import express from "express"
import productRouter from "./routes/product"
import orderRouter from "./routes/order"



const app = express()
const port = 3000

app.use(express.json())
app.use("/api/v1/products", productRouter)
app.use("/api/v1/orders", orderRouter)

app.listen (port, ()=> {
    console.log("server is running")
})