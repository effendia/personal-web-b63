import { Router } from "express";
import { register } from "../controllers/auth";
import { create, findAll, update, remove } from "../controllers/auth-product";
import { authenticate, authorize } from "../middlewers/auth";

const router = Router();

router.post("/register", register);



router.post("/", authenticate, authorize(["admin"]), create);
router.get("/", authenticate, findAll);
router.put("/:id", authenticate, authorize(["admin"]), update);
router.delete("/:id", authenticate, authorize(["admin"]), remove);

export default router;
