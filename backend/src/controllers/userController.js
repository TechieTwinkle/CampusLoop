import mongoose from "mongoose";
import User from "../models/User.js";
import { formatUserProfile } from "./authController.js";

// 1. Get current logged-in student's profile
export const getMyProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: formatUserProfile(req.user),
    });
  } catch (error) {
    console.error("Get my profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load profile",
    });
  }
};

// 2. Update current logged-in student's profile
export const updateMyProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "tagline",
      "bio",
      "department",
      "year",
      "isPrivate",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid profile fields provided for update",
      });
    }

    if (updates.name !== undefined) {
      updates.name = String(updates.name).trim();
      if (updates.name.length < 2 || updates.name.length > 50) {
        return res.status(400).json({
          success: false,
          message: "Name must contain between 2 and 50 characters",
        });
      }
    }

    if (updates.tagline !== undefined) {
      updates.tagline = String(updates.tagline).trim();
      if (updates.tagline.length > 40) {
        return res.status(400).json({
          success: false,
          message: "Tagline cannot exceed 40 characters",
        });
      }
    }

    if (updates.bio !== undefined) {
      updates.bio = String(updates.bio).trim();
      if (updates.bio.length > 250) {
        return res.status(400).json({
          success: false,
          message: "Bio cannot exceed 250 characters",
        });
      }
    }

    if (updates.department !== undefined) {
      updates.department = String(updates.department).trim();
    }

    if (updates.year !== undefined) {
      if (updates.year === null || updates.year === "") {
        updates.year = null;
      } else {
        const numericYear = Number(updates.year);
        if (!Number.isInteger(numericYear) || numericYear < 1 || numericYear > 6) {
          return res.status(400).json({
            success: false,
            message: "Academic year must be between 1 and 6",
          });
        }
        updates.year = numericYear;
      }
    }

    if (updates.isPrivate !== undefined) {
      updates.isPrivate = Boolean(updates.isPrivate);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: formatUserProfile(updatedUser),
    });
  } catch (error) {
    console.error("Update profile error:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

// 3. Get another student's profile by user ID
export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findOne({
      _id: id,
      isActive: true,
      isVerified: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: formatUserProfile(user),
    });
  } catch (error) {
    console.error("Get user profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load student profile",
    });
  }
};