import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ["Hackathon", "Cultural", "Education", "Arts", "Placements", "Sports"],
      required: true,
      index: true,
    },
    date: {
      type: String, // YYYY-MM-DD so eventDateParts() and date.localeCompare() work identically
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    place: {
      type: String,
      required: true,
      trim: true,
    },
    action: {
      type: String,
      enum: ["register", "interested"],
      default: "register",
    },
    art: {
      variant: {
        type: String,
        default: "rays",
      },
      bg: {
        type: String,
        default: "#a855f7",
      },
      fg: {
        type: String,
        default: "#09090b",
      },
      accent: {
        type: String,
        default: "#bef264",
      },
    },
    baseAttendeeCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    attendees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;
