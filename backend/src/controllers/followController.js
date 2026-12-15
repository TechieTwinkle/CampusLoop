import mongoose from "mongoose";
import Follow from "../models/Follow.js";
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

// 1. Get verified campus people + current user's follow relationship with each
export const getCampusPeople = async (req, res) => {
  try {
    const currentUserId = req.user._id;

    const [users, myFollows] = await Promise.all([
      User.find({ _id: { $ne: currentUserId }, isVerified: true })
        .select("name email department year bio avatar isPrivate followerCount followingCount")
        .sort({ createdAt: -1 })
        .limit(100),
      Follow.find({ follower: currentUserId }).select("following status"),
    ]);

    const followMap = new Map(
      myFollows.map((f) => [String(f.following), f.status])
    );

    const people = users.map((u) => {
      const status = followMap.get(String(u._id)) || null;
      return {
        id: String(u._id),
        name: deriveDisplayName(u),
        username: deriveHandle(u),
        department: u.department || "Chitkara University",
        year: u.year || "",
        bio: u.bio || "",
        avatar: u.avatar || "",
        isPrivate: Boolean(u.isPrivate),
        followerCount: u.followerCount ?? 0,
        followingCount: u.followingCount ?? 0,
        following: status === "accepted",
        requestStatus: status, // "accepted" | "pending" | null
      };
    });

    return res.status(200).json({
      success: true,
      people,
    });
  } catch (error) {
    console.error("Get campus people error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load campus directory",
    });
  }
};

// 2. Toggle follow / unfollow (or send / cancel private follow request)
export const toggleFollow = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    if (String(currentUserId) === String(targetUserId)) {
      return res.status(400).json({
        success: false,
        message: "You cannot follow yourself",
      });
    }

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }
    await createNotification({
  recipient: targetUserId,
  actor: currentUserId,
  type: "follow",
  text: "started following you.",
});

    const existing = await Follow.findOne({
      follower: currentUserId,
      following: targetUserId,
    });

    // Case A: Already following or pending -> unfollow / cancel request
    if (existing) {
      await Follow.findByIdAndDelete(existing._id);

      if (existing.status === "accepted") {
        await Promise.all([
          User.findOneAndUpdate(
            { _id: currentUserId, followingCount: { $gt: 0 } },
            { $inc: { followingCount: -1 } }
          ),
          User.findOneAndUpdate(
            { _id: targetUserId, followerCount: { $gt: 0 } },
            { $inc: { followerCount: -1 } }
          ),
        ]);
      }

      const updatedMe = await User.findById(currentUserId).select("followerCount followingCount");

      return res.status(200).json({
        success: true,
        following: false,
        requestStatus: null,
        followingCount: updatedMe?.followingCount ?? 0,
      });
    }

    // Case B: Create new follow (pending if target account is private, accepted otherwise)
    const status = targetUser.isPrivate ? "pending" : "accepted";

    await Follow.create({
      follower: currentUserId,
      following: targetUserId,
      status,
    });

    if (status === "accepted") {
      await Promise.all([
        User.findByIdAndUpdate(currentUserId, { $inc: { followingCount: 1 } }),
        User.findByIdAndUpdate(targetUserId, { $inc: { followerCount: 1 } }),
      ]);
    }

    const updatedMe = await User.findById(currentUserId).select("followerCount followingCount");

    return res.status(201).json({
      success: true,
      following: status === "accepted",
      requestStatus: status,
      followingCount: updatedMe?.followingCount ?? 0,
    });
  } catch (error) {
    console.error("Toggle follow error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to update follow status",
    });
  }
};

// 3. List incoming pending follow requests for the logged-in user
export const getPendingRequests = async (req, res) => {
  try {
    const requests = await Follow.find({
      following: req.user._id,
      status: "pending",
    })
      .sort({ createdAt: -1 })
      .populate("follower", "name email department year avatar");

    const formatted = requests.map((r) => ({
      id: String(r._id),
      from: {
        id: String(r.follower._id),
        name: deriveDisplayName(r.follower),
        username: deriveHandle(r.follower),
        department: r.follower.department || "",
        avatar: r.follower.avatar || "",
      },
      createdAt: r.createdAt,
    }));

    return res.status(200).json({
      success: true,
      requests: formatted,
    });
  } catch (error) {
    console.error("Get follow requests error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load follow requests",
    });
  }
};

// 4. Accept or decline an incoming follow request
export const respondToFollowRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { action } = req.body; // "accept" | "decline"

    if (!mongoose.Types.ObjectId.isValid(requestId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID",
      });
    }

    if (!["accept", "decline"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Action must be 'accept' or 'decline'",
      });
    }

    const followDoc = await Follow.findOne({
      _id: requestId,
      following: req.user._id,
      status: "pending",
    });

    if (!followDoc) {
      return res.status(404).json({
        success: false,
        message: "Follow request not found",
      });
    }

    if (action === "decline") {
      await Follow.findByIdAndDelete(followDoc._id);
      return res.status(200).json({
        success: true,
        message: "Follow request declined",
      });
    }

    followDoc.status = "accepted";
    await followDoc.save();

    await Promise.all([
      User.findByIdAndUpdate(followDoc.follower, { $inc: { followingCount: 1 } }),
      User.findByIdAndUpdate(req.user._id, { $inc: { followerCount: 1 } }),
    ]);

    return res.status(200).json({
      success: true,
      message: "Follow request accepted",
    });
  } catch (error) {
    console.error("Respond to follow request error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to process follow request",
    });
  }
};