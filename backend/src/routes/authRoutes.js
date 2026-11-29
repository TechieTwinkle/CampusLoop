
import express from "express";

import {
  register,
  verifyOTPController,
  resendOTP,
  login,
  getMe,
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public authentication routes
router.post("/register", register);
router.post("/verify-otp", verifyOTPController);
router.post("/resend-otp", resendOTP);
router.post("/login", login);

// Protected route
router.get("/me", authMiddleware, getMe);

export default router;
