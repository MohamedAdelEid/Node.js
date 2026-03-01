import Comment from "../Models/Comment.js";
import Post from "../Models/Post.js";

export default class CommentController {
  static async index(req, res) {
    try {
      const comments = await Comment.find({ user: req.user._id });

      res.status(200).json({
        data: comments,
      });
    } catch (error) {
      res.status(500).json({
        message: "failed fetch comments.",
      });
    }
  }

  static async store(req, res) {
    try {
      const { content, postId } = req.body;

      const post = await Post.findById(postId);

      if (!post) {
        return res.status(404).json({
          message: "post not found.",
        });
      }

      const comment = await Comment.create({
        content,
        user: req.user._id,
        post: postId,
      });

      res.status(201).json({
        message: "comment created successfully.",
        data: comment,
      });
    } catch (error) {
      res.status(400).json({
        message: "failed create comment",
      });
    }
  }

  static async update(req, res) {
    try {
      const { content } = req.body;

      const comment = await Comment.findByIdAndUpdate(
        req.params.id,
        { content },
        { new: true },
      );

      res.status(200).json({
        message: "Comment updated successfully.",
        data: comment,
      });
    } catch (error) {
      res.status(400).json({
        message: "Failed to update comment.",
      });
    }
  }
  static async destroy(req, res) {
    try {
      await Comment.findByIdAndDelete(req.params.id);

      res.status(200).json({
        message: "Comment deleted successfully.",
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to delete comment.",
      });
    }
  }

  static async getByPost(req, res) {
    try {
      const comments = await Comment.find({ post: req.params.postId });

      res.status(200).json({
        data: comments,
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch comments.",
      });
    }
  }
}
