import mongoose from "mongoose";
import Event from "../models/Event.js";

const DEFAULT_EVENTS = [
  {
    title: "Placement Talk",
    category: "Placements",
    date: "2026-11-03",
    time: "11:00 AM",
    place: "Main Auditorium",
    action: "register",
    baseAttendeeCount: 340,
    art: { variant: "grid", bg: "#3b82f6", fg: "#fafaf9", accent: "#bef264" },
  },
  {
    title: "Open Mic Night",
    category: "Cultural",
    date: "2026-11-05",
    time: "6:00 PM",
    place: "Auditorium Lawn",
    action: "interested",
    baseAttendeeCount: 176,
    art: { variant: "bars", bg: "#09090b", fg: "#f472b6", accent: "#bef264" },
  },
  {
    title: "HackLoop 2026",
    category: "Hackathon",
    date: "2026-11-08",
    time: "9:00 AM",
    place: "Innovation Lab",
    action: "register",
    baseAttendeeCount: 412,
    art: { variant: "rays", bg: "#a855f7", fg: "#09090b", accent: "#bef264" },
  },
  {
    title: "Tech Talk Series",
    category: "Education",
    date: "2026-11-12",
    time: "11:00 AM",
    place: "Seminar Hall 2",
    action: "interested",
    baseAttendeeCount: 98,
    art: { variant: "building", bg: "#fafaf9", fg: "#09090b", accent: "#a855f7" },
  },
  {
    title: "Inter-Dept Football",
    category: "Sports",
    date: "2026-11-15",
    time: "4:00 PM",
    place: "Main Ground",
    action: "register",
    baseAttendeeCount: 220,
    art: { variant: "dots", bg: "#bef264", fg: "#09090b", accent: "#a855f7" },
  },
  {
    title: "Art & Design Fest",
    category: "Arts",
    date: "2026-11-20",
    time: "10:00 AM",
    place: "Central Plaza",
    action: "interested",
    baseAttendeeCount: 154,
    art: { variant: "dots", bg: "#f472b6", fg: "#09090b", accent: "#fafaf9" },
  },
];

function formatEvent(doc, currentUserId) {
  const attendeeIds = Array.isArray(doc.attendees) ? doc.attendees.map(String) : [];
  const going = currentUserId ? attendeeIds.includes(String(currentUserId)) : false;

  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category,
    date: doc.date,
    time: doc.time,
    place: doc.place,
    action: doc.action || "register",
    art: {
      variant: doc.art?.variant || "rays",
      bg: doc.art?.bg || "#a855f7",
      fg: doc.art?.fg || "#09090b",
      accent: doc.art?.accent || "#bef264",
    },
    attendees: (doc.baseAttendeeCount ?? 0) + attendeeIds.length,
    going,
  };
}

async function ensureSeeded() {
  const count = await Event.countDocuments();
  if (count === 0) {
    await Event.insertMany(DEFAULT_EVENTS);
  }
}

// 1. Get all campus events
export const getEvents = async (req, res) => {
  try {
    await ensureSeeded();

    const docs = await Event.find().sort({ date: 1, createdAt: 1 });
    const events = docs.map((doc) => formatEvent(doc, req.user._id));

    return res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Get events error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load campus events",
    });
  }
};

// 2. Toggle RSVP (Register / Interested) for an event
export const toggleEventRsvp = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const existing = await Event.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const alreadyGoing = existing.attendees.some(
      (attendeeId) => String(attendeeId) === String(currentUserId)
    );

    const updated = await Event.findByIdAndUpdate(
      id,
      alreadyGoing
        ? { $pull: { attendees: currentUserId } }
        : { $addToSet: { attendees: currentUserId } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      event: formatEvent(updated, currentUserId),
    });
  } catch (error) {
    console.error("Toggle event RSVP error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to update event RSVP",
    });
  }
};

// 3. Create a new campus event
export const createEvent = async (req, res) => {
  try {
    const { title, category, date, time, place, action, art } = req.body;

    if (!title?.trim() || !category || !date?.trim() || !time?.trim() || !place?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title, category, date, time, and place are required",
      });
    }

    const created = await Event.create({
      title: title.trim(),
      category,
      date: date.trim(),
      time: time.trim(),
      place: place.trim(),
      action: action === "interested" ? "interested" : "register",
      art: art || undefined,
      attendees: [req.user._id],
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      event: formatEvent(created, req.user._id),
    });
  } catch (error) {
    console.error("Create event error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to create event",
    });
  }
};