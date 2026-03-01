import Post from "../Models/Post.js";
import Comment from "../Models/Comment.js";

export const authorizePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    if (post.user.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "you can only modify your posts only",
      });
    }

    req.post = post;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "You cannot do anything for this post",
    });
  }
};

export const authorizeComment = async (req, res, next) => {
  try {
    const commentId = req.params.id;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "you can only modify your comments only",
      });
    }

    req.comment = comment;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "You cannot do anything for this comment.",
    });
  }
};

export default { authorizePost, authorizeComment };
