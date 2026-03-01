import { Router } from "express";
import PostController from "../Controllers/PostController.js";
import { authenticate, authorizePost } from "../Middlewares/index.js";

const router = Router();

router.use(authenticate);

router.get("/", PostController.index);
router.post("/", PostController.store);

router.patch("/:id", authorizePost, PostController.update);
router.delete("/:id", authorizePost, PostController.destroy);

export default router;
