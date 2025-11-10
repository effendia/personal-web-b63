import express from "express"
import {  getPosts, getPostComments} from "../controllers/post"

const router = express.Router()

router.get('/posts', getPosts)
router.get('/posts/:id/comments', getPostComments)


export default router