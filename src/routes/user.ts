import express from "express"
import { createUser,getUsers,updateUser,deleteUser } from "../controllers/user"

const router = express.Router()

router.get('/users', getUsers)
router.post('/user', createUser)
router.put('/user/:id', updateUser)
router.delete('/user/:id', deleteUser)

export default router