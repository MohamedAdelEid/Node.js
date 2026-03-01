import { Router } from "express";
import CommentController from "../Controllers/CommentController.js";
import { authenticate, authorizeComment } from "../Middlewares/index.js";

const router = Router();

router.use(authenticate);

router.get("/", CommentController.index);
router.post("/", CommentController.store);
router.get("/post/:postId", CommentController.getByPost);

router.patch("/:id", authorizeComment, CommentController.update);
router.delete("/:id", authorizeComment, CommentController.destroy);

export default router;
