import User from "../models/User.js";
import { uploadBufferToCloudinary } from "../config/cloudinary.js";

/**
 * POST /api/uploads/avatar
 * Uploads a profile avatar to Cloudinary and updates the logged-in user's avatar URL.
 */
export async function uploadAvatar(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image file to upload.",
      });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: "campusloop/avatars",
      transformation: [
        { width: 400, height: 400, crop: "fill", gravity: "face" },
        { quality: "auto", fetch_format: "auto" },
      ],
    });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatar: result.secure_url },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Profile avatar updated.",
      url: result.secure_url,
      user,
    });
  } catch (error) {
    console.error("Avatar upload error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload avatar.",
    });
  }
}

/**
 * POST /api/uploads/post-image
 * Uploads a post attachment image to Cloudinary and returns its secure URL.
 */
export async function uploadPostImage(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image file to upload.",
      });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: "campusloop/posts",
      transformation: [
        { width: 1200, crop: "limit" },
        { quality: "auto", fetch_format: "auto" },
      ],
    });

    return res.status(200).json({
      success: true,
      message: "Post image uploaded.",
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Post image upload error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload image.",
    });
  }
}