import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "title should be at least 3 chars"],
      maxlength: [200, "title should be at most 200 chars"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      minlength: [10, "content should be at least only 10 chars"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "user is required"],
    },
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.model("Post", postSchema);

export default Post;
