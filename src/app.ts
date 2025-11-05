import express  from "express"
import postRouter from "./routes/post-route"
import userRouter from "./routes/user"

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/api/v1", postRouter)
app.use("/api/v1", userRouter)


app.listen(process.env.PORT, () =>{
    console.log("server is running")
})