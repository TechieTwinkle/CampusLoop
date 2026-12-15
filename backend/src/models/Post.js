import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    body: {
      type: String,
      required: [true, "Comment text is required"],
      trim: true,
      maxlength: [280, "Comment cannot exceed 280 characters"],
    },
  },
  {
    timestamps: true,
  }
);

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: ["general", "events", "clubs", "academics", "placements"],
      default: "general",
      index: true,
    },
    body: {
      type: String,
      required: [true, "Post content is required"],
      trim: true,
      maxlength: [280, "Post cannot exceed 280 characters"],
    },
    image: {
      type: String,
      default: "",
      trim: true,
    },
    hashtags: {
      type: [String],
      default: [],
      index: true,
    },
    art: {
      variant: { type: String },
      bg: { type: String },
      fg: { type: String },
      accent: { type: String },
      label: { type: String },
    },
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

postSchema.index({ createdAt: -1 });

const Post = mongoose.model("Post", postSchema);

export default Post;
