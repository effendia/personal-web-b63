import express from "express"
import postRoute from "./routes/post"

const app = express()
app.use(express.json())


app.use('/api/v1', postRoute)

app.listen(process.env.PORT, () =>{
    console.log("server is running")
})