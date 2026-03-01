import Post from "../Models/Post.js";
import Comment from "../Models/Comment.js";

export default class PostController {
  static async index(req, res) {
    try {
      const posts = await Post.find({ user: req.user._id });

      res.status(200).json({
        data: posts,
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch posts.",
      });
    }
  }
  static async show(req, res) {
    try {
      const post = await Post.findById(req.params.id);

      if (!post) {
        return res.status(404).json({
          message: "this post is not found",
        });
      }

      if (post.user._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: "you can only view your own posts",
        });
      }

      res.status(200).json({
        data: post,
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch post",
      });
    }
  }

  static async store(req, res) {
    try {
      const { title, content } = req.body;

      const post = await Post.create({
        title,
        content,
        user: req.user._id,
      });

      res.status(201).json({
        message: "Post created successfully.",
        data: post,
      });
    } catch (error) {
      res.status(400).json({
        message: "Failed to create post",
      });
    }
  }

  static async update(req, res) {
    try {
      const { title, content } = req.body;

      const post = await Post.findByIdAndUpdate(
        req.params.id,
        { title, content },
        { new: true },
      );

      res.status(200).json({
        message: "Post updated successfully",
        data: post,
      });
    } catch (error) {
      res.status(400).json({
        message: "Failed to update post.",
      });
    }
  }

  static async destroy(req, res) {
    try {
      const post = await Post.findById(req.params.id);

      if (!post) {
        return res.status(404).json({
          message: "Post not found.",
        });
      }

      await Comment.deleteMany({ post: req.params.id });
      await Post.findByIdAndDelete(req.params.id);

      res.status(200).json({
        message: "Post deleted successfully.",
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to delete post.",
      });
    }
  }
}
