import mongoose from "mongoose";
import Notification from "../models/Notification.js";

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

function formatNotification(doc) {
  const createdMs = doc.createdAt ? new Date(doc.createdAt).getTime() : Date.now();
  const minutesAgo = Math.max(0, Math.floor((Date.now() - createdMs) / 60000));

  return {
    id: String(doc._id),
    type: doc.type,
    actor: deriveDisplayName(doc.actor),
    actorAvatar: doc.actor?.avatar || "",
    text: doc.text,
    minutesAgo,
    read: Boolean(doc.read),
  };
}

// Reusable helper for other controllers (never notifies a user about their own action)
export async function createNotification({
  recipient,
  actor,
  type,
  text,
  post = null,
}) {
  try {
    if (!recipient || !actor) return null;
    if (String(recipient) === String(actor)) return null;

    return await Notification.create({
      recipient,
      actor,
      type,
      text,
      post,
    });
  } catch (error) {
    console.error("Create notification error:", error.message);
    return null;
  }
}

// 1. Get notifications for the logged-in user
export const getNotifications = async (req, res) => {
  try {
    const docs = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("actor", "name email avatar");

    const notifications = docs.map(formatNotification);

    return res.status(200).json({
      success: true,
      notifications,
    });
  } catch (error) {
    console.error("Get notifications error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load notifications",
    });
  }
};

// 2. Mark a single notification as read
export const markNotificationRead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification ID",
      });
    }

    const updated = await Notification.findOneAndUpdate(
      { _id: id, recipient: req.user._id },
      { $set: { read: true } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Mark notification read error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to update notification",
    });
  }
};

// 3. Mark all notifications as read
export const markAllNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, read: false },
      { $set: { read: true } }
    );

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Mark all notifications read error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to mark notifications as read",
    });
  }
};