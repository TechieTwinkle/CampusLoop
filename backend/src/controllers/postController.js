import mongoose from "mongoose";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { createNotification } from "./notificationController.js";

function deriveDisplayName(userDoc) {
  if (!userDoc) return "Student";
  const trimmed = (userDoc.name || "").trim();
  if (trimmed && trimmed.toLowerCase() !== "test user") {
    return trimmed;
  }
  const email = userDoc.email || "";
  const localPart = email.split("@")[0] || "";
  const firstSegment = localPart.split(".")[0] || localPart;
  const lettersOnly = firstSegment.replace(/\d+/g, "").trim();
  if (!lettersOnly) return "Student";
  return lettersOnly.charAt(0).toUpperCase() + lettersOnly.slice(1).toLowerCase();
}

function deriveHandle(userDoc) {
  if (!userDoc?.email) return "student";
  return userDoc.email.split("@")[0];
}

export function formatPost(postDoc, currentUserId) {
  const userIdStr = String(currentUserId);
  const authorDoc = postDoc.author || {};
  const authorIdStr = String(authorDoc._id || postDoc.author);

  const likedBy = Array.isArray(postDoc.likedBy) ? postDoc.likedBy : [];
  const savedBy = Array.isArray(postDoc.savedBy) ? postDoc.savedBy : [];
  const comments = Array.isArray(postDoc.comments) ? postDoc.comments : [];

  const createdMs = postDoc.createdAt ? new Date(postDoc.createdAt).getTime() : Date.now();
  const minutesAgo = Math.max(0, Math.floor((Date.now() - createdMs) / 60000));

  return {
    id: String(postDoc._id),
    mine: authorIdStr === userIdStr,
    author: {
      id: authorIdStr,
      name: deriveDisplayName(authorDoc),
      username: deriveHandle(authorDoc),
      department: authorDoc.department || "",
      avatar: authorDoc.avatar || "",
      isClub: authorDoc.role === "admin",
    },
    category: postDoc.category || "general",
    minutesAgo,
    createdAt: postDoc.createdAt,
    body: postDoc.body,
    image: postDoc.image || "",
    hashtags: Array.isArray(postDoc.hashtags) ? postDoc.hashtags : [],
    art: postDoc.art && postDoc.art.variant ? postDoc.art : null,
    likes: likedBy.length,
    comments: comments.length,
    liked: likedBy.some((id) => String(id) === userIdStr),
    saved: savedBy.some((id) => String(id) === userIdStr),
    commentList: comments.map((c) => ({
      id: String(c._id),
      name: deriveDisplayName(c.author),
      username: deriveHandle(c.author),
      body: c.body,
      createdAt: c.createdAt,
    })),
  };
}

// 1. Get newest-first social feed
export const getFeed = async (req, res) => {
  try {
    const posts = await Post.find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .populate("author", "name email department avatar role")
      .populate("comments.author", "name email");

    const formatted = posts.map((post) => formatPost(post, req.user._id));

    return res.status(200).json({
      success: true,
      posts: formatted,
    });
  } catch (error) {
    console.error("Get feed error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load campus feed",
    });
  }
};

// 2. Create a new post
export const createPost = async (req, res) => {
  try {
    const { body, category = "general", art = null, image = "" } = req.body;

    if (!body || !String(body).trim()) {
      return res.status(400).json({
        success: false,
        message: "Post content cannot be empty",
      });
    }

    const trimmedBody = String(body).trim();

    if (trimmedBody.length > 280) {
      return res.status(400).json({
        success: false,
        message: "Post cannot exceed 280 characters",
      });
    }

    const validCategories = ["general", "events", "clubs", "academics", "placements"];
    const normalizedCategory = validCategories.includes(category) ? category : "general";

    const hashtags = [
      ...new Set([...trimmedBody.matchAll(/#(\w+)/g)].map((m) => m[1])),
    ];

    const normalizedImage = typeof image === "string" ? image.trim() : "";

    const created = await Post.create({
      author: req.user._id,
      category: normalizedCategory,
      body: trimmedBody,
      image: normalizedImage,
      hashtags,
      art: art && art.variant ? art : undefined,
    });

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { postCount: 1 },
    });

    const populated = await Post.findById(created._id)
      .populate("author", "name email department avatar role")
      .populate("comments.author", "name email");

    return res.status(201).json({
      success: true,
      message: "Post published",
      post: formatPost(populated, req.user._id),
    });
  } catch (error) {
    console.error("Create post error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to publish post",
    });
  }
};

// 3. Toggle like on a post
export const toggleLike = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const alreadyLiked = post.likedBy.some(
      (userId) => String(userId) === String(req.user._id)
    );

    const updateOperator = alreadyLiked
      ? { $pull: { likedBy: req.user._id } }
      : { $addToSet: { likedBy: req.user._id } };

    const updated = await Post.findByIdAndUpdate(id, updateOperator, { new: true })
      .populate("author", "name email department avatar role")
      .populate("comments.author", "name email");

    if (!alreadyLiked) {
      const snippet = (post.body || "").trim().slice(0, 48);
      await createNotification({
        recipient: post.author,
        actor: req.user._id,
        type: "like",
        text: snippet
          ? `liked your post: "${snippet}${post.body.trim().length > 48 ? "..." : ""}"`
          : "liked your post.",
        post: post._id,
      });
    }

    return res.status(200).json({
      success: true,
      post: formatPost(updated, req.user._id),
    });
  } catch (error) {
    console.error("Toggle like error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update like",
    });
  }
};

// 4. Toggle save/bookmark on a post
export const toggleSave = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const alreadySaved = post.savedBy.some(
      (userId) => String(userId) === String(req.user._id)
    );

    const updateOperator = alreadySaved
      ? { $pull: { savedBy: req.user._id } }
      : { $addToSet: { savedBy: req.user._id } };

    const updated = await Post.findByIdAndUpdate(id, updateOperator, { new: true })
      .populate("author", "name email department avatar role")
      .populate("comments.author", "name email");

    return res.status(200).json({
      success: true,
      post: formatPost(updated, req.user._id),
    });
  } catch (error) {
    console.error("Toggle save error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to save post",
    });
  }
};

// 5. Add a comment to a post
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    if (!body || !String(body).trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot be empty",
      });
    }

    const trimmedBody = String(body).trim();

    if (trimmedBody.length > 280) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot exceed 280 characters",
      });
    }

    const updated = await Post.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            author: req.user._id,
            body: trimmedBody,
          },
        },
      },
      { new: true, runValidators: true }
    )
      .populate("author", "name email department avatar role")
      .populate("comments.author", "name email");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const preview = trimmedBody.slice(0, 60);
    await createNotification({
      recipient: updated.author?._id || updated.author,
      actor: req.user._id,
      type: "comment",
      text: `commented: "${preview}${trimmedBody.length > 60 ? "..." : ""}"`,
      post: updated._id,
    });

    return res.status(201).json({
      success: true,
      post: formatPost(updated, req.user._id),
    });
  } catch (error) {
    console.error("Add comment error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to post comment",
    });
  }
};

// 6. Delete own post
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    if (String(post.author) !== String(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own posts",
      });
    }

    await Post.findByIdAndDelete(id);

    await User.findOneAndUpdate(
      { _id: req.user._id, postCount: { $gt: 0 } },
      { $inc: { postCount: -1 } }
    );

    return res.status(200).json({
      success: true,
      message: "Post deleted",
    });
  } catch (error) {
    console.error("Delete post error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete post",
    });
  }
};
