import mongoose from "mongoose";
import Community from "../models/Community.js";

const DEFAULT_COMMUNITIES = [
  {
    name: "Coding Club",
    type: "Club",
    baseMemberCount: 480,
    blurb: "Hackathons, DSA circles and weekend builds.",
    tone: "#a855f7",
  },
  {
    name: "Robotics Club",
    type: "Club",
    baseMemberCount: 320,
    blurb: "Line followers, drones and a lot of soldering.",
    tone: "#f472b6",
  },
  {
    name: "Photography Society",
    type: "Club",
    baseMemberCount: 210,
    blurb: "Photo walks, exhibitions and editing nights.",
    tone: "#bef264",
  },
  {
    name: "Entrepreneurship Cell",
    type: "Club",
    baseMemberCount: 275,
    blurb: "Pitch nights, mentors and early-stage ideas.",
    tone: "#3b82f6",
  },
  {
    name: "Music Society",
    type: "Club",
    baseMemberCount: 390,
    blurb: "Open mics, jam rooms and the annual fest.",
    tone: "#f472b6",
  },
  {
    name: "Computer Science",
    type: "Department",
    baseMemberCount: 920,
    blurb: "Announcements, notes and labs for CS students.",
    tone: "#a855f7",
  },
  {
    name: "Electronics",
    type: "Department",
    baseMemberCount: 640,
    blurb: "Circuits, signals and project showcases.",
    tone: "#3b82f6",
  },
  {
    name: "Design",
    type: "Department",
    baseMemberCount: 310,
    blurb: "Studio crits, portfolios and design weeks.",
    tone: "#bef264",
  },
];

function formatCommunity(doc, currentUserId) {
  const memberIds = Array.isArray(doc.members) ? doc.members.map(String) : [];
  const joined = currentUserId ? memberIds.includes(String(currentUserId)) : false;

  return {
    id: String(doc._id),
    name: doc.name,
    type: doc.type,
    blurb: doc.blurb,
    tone: doc.tone || "#a855f7",
    members: (doc.baseMemberCount ?? 0) + memberIds.length,
    joined,
  };
}

async function ensureSeeded() {
  const count = await Community.countDocuments();
  if (count === 0) {
    await Community.insertMany(DEFAULT_COMMUNITIES);
  }
}

// 1. Get all campus clubs & departments
export const getCommunities = async (req, res) => {
  try {
    await ensureSeeded();

    const docs = await Community.find().sort({ createdAt: 1 });
    const communities = docs.map((doc) => formatCommunity(doc, req.user._id));

    return res.status(200).json({
      success: true,
      communities,
    });
  } catch (error) {
    console.error("Get communities error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load campus communities",
    });
  }
};

// 2. Join or leave a community
export const toggleJoinCommunity = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid community ID",
      });
    }

    const existing = await Community.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Community not found",
      });
    }

    const alreadyJoined = existing.members.some(
      (memberId) => String(memberId) === String(currentUserId)
    );

    const updated = await Community.findByIdAndUpdate(
      id,
      alreadyJoined
        ? { $pull: { members: currentUserId } }
        : { $addToSet: { members: currentUserId } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      community: formatCommunity(updated, currentUserId),
    });
  } catch (error) {
    console.error("Toggle community join error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to update membership",
    });
  }
};

// 3. Create a new club or department
export const createCommunity = async (req, res) => {
  try {
    const { name, type, blurb, tone } = req.body;

    if (!name?.trim() || !type || !blurb?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, type, and blurb are required",
      });
    }

    if (!["Club", "Department"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be 'Club' or 'Department'",
      });
    }

    const created = await Community.create({
      name: name.trim(),
      type,
      blurb: blurb.trim(),
      tone: tone || "#a855f7",
      members: [req.user._id],
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      community: formatCommunity(created, req.user._id),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A community with that name already exists",
      });
    }
    console.error("Create community error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to create community",
    });
  }
};