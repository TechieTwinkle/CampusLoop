import mongoose from "mongoose";

const communitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["Club", "Department"],
      required: true,
      index: true,
    },
    blurb: {
      type: String,
      required: true,
      trim: true,
      maxlength: 240,
    },
    tone: {
      type: String,
      default: "#a855f7",
      trim: true,
    },
    baseMemberCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    members: [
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

const Community = mongoose.model("Community", communitySchema);

export default Community;