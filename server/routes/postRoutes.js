import { Router } from "express";
const router = Router();
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} from "../controllers/postController.js";
import { Post } from "../models/post.js";

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

router.post("/users/:userId/posts", async (req, res) => {
  const { userId } = req.params;
  const { title, content } = req.body;
  try {
    const post = await Post.create({ title, content, userId });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to create post for user" });
  }
});

router.get("/users/:userId/posts", async (req, res) => {
  const { userId } = req.params;
  try {
    const posts = await Post.findAll({ where: { userId } });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to get posts for user" });
  }
});

export default router;