import express from "express";

import {
  getMyProfile,
  updateMyProfile,
  getUserProfile,
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All user profile routes require authentication
router.use(authMiddleware);

// Current logged-in student's profile
router.get("/me", getMyProfile);
router.patch("/me", updateMyProfile);

// View another student's profile by ID
router.get("/:id", getUserProfile);

export default router;