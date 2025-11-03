import express from "express"
import { getPosts,createPosts, deletePosts } from "../controllers/post-controller"

const router = express.Router()

router.get('/posts', getPosts)
router.get('/posts', createPosts)

export default router