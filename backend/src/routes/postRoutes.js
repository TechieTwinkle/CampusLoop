import express from "express";

import {
  getFeed,
  createPost,
  toggleLike,
  toggleSave,
  addComment,
  deletePost,
} from "../controllers/postController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All post routes require authentication
router.use(authMiddleware);

router.get("/", getFeed);
router.post("/", createPost);
router.post("/:id/like", toggleLike);
router.post("/:id/save", toggleSave);
router.post("/:id/comments", addComment);
router.delete("/:id", deletePost);

export default router;