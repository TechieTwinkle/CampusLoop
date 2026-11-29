import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User.js";
import VerificationCode from "../models/VerificationCode.js";

import generateOTP from "../utils/generateOTP.js";
import { hashOTP, verifyOTP } from "../utils/otpUtils.js";
import { sendVerificationEmail } from "../utils/emailService.js";

// Helper to keep user payload consistent across login, getMe, and profile endpoints
export const formatUserProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  department: user.department,
  year: user.year,
  tagline: user.tagline || "",
  bio: user.bio || "",
  avatar: user.avatar || "",
  role: user.role,
  isPrivate: user.isPrivate,
  followerCount: user.followerCount ?? 0,
  followingCount: user.followingCount ?? 0,
  postCount: user.postCount ?? 0,
});

// Generate a six-digit OTP and save its hash
const createAndSendOTP = async (email) => {
  const otp = generateOTP();

  await VerificationCode.findOneAndUpdate(
    { email, purpose: "signup" },
    {
      $set: {
        codeHash: hashOTP(otp),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        attempts: 0,
        consumedAt: null,
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );

  await sendVerificationEmail(email, otp);
};

// 1. Register a new student
export const register = async (req, res) => {
  try {
    const { name, email, password, department, year } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[a-zA-Z0-9._%+-]+@chitkara\.edu\.in$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please use your Chitkara college email",
      });
    }

    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        success: false,
        message: "Password must contain between 8 and 72 characters",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: existingUser.isVerified
          ? "An account with this email already exists"
          : "Account already registered. Please request a new OTP.",
      });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      department,
      year: year ? Number(year) : null,
      role: "student",
      isVerified: false,
    });

    // Generate OTP and send verification email
    await createAndSendOTP(normalizedEmail);

    return res.status(201).json({
      success: true,
      message: "Registration successful. Please verify your email using the OTP sent to you.",
      userId: user._id,
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
};

// 2. Verify student email using OTP
export const verifyOTPController = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp || !/^\d{6}$/.test(String(otp))) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid six-digit OTP and email",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const verification = await VerificationCode.findOne({
      email: normalizedEmail,
      purpose: "signup",
    }).select("+codeHash");

    if (!verification || verification.consumedAt) {
      return res.status(400).json({
        success: false,
        message: "Invalid or already used OTP",
      });
    }

    if (verification.expiresAt <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one.",
      });
    }

    if (verification.attempts >= 5) {
      return res.status(429).json({
        success: false,
        message: "Maximum OTP attempts reached. Please request a new OTP.",
      });
    }

    const isCorrect = verifyOTP(String(otp), verification.codeHash);

    if (!isCorrect) {
      const updatedVerification =
        await VerificationCode.findOneAndUpdate(
          {
            _id: verification._id,
            consumedAt: null,
            expiresAt: { $gt: new Date() },
            attempts: { $lt: 5 },
          },
          { $inc: { attempts: 1 } },
          { new: true }
        );

      if (!updatedVerification) {
        return res.status(429).json({
          success: false,
          message: "Maximum OTP attempts reached or OTP expired. Please request a new one.",
        });
      }

      return res.status(400).json({
        success: false,
        message: `Incorrect OTP. ${5 - updatedVerification.attempts} attempts remaining.`,
      });
    }

    // Consume OTP so it cannot be reused
    const consumed = await VerificationCode.updateOne(
      {
        _id: verification._id,
        consumedAt: null,
        expiresAt: { $gt: new Date() },
        attempts: { $lt: 5 },
      },
      { $set: { consumedAt: new Date() } }
    );

    if (consumed.modifiedCount !== 1) {
      return res.status(400).json({
        success: false,
        message: "OTP is expired or has already been used",
      });
    }

    const user = await User.findOneAndUpdate(
      { email: normalizedEmail, isVerified: false },
      { $set: { isVerified: true } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Unverified student account not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now log in.",
    });

  } catch (error) {
    console.error("OTP verification error:", error.message);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed",
    });
  }
};

// 3. Resend OTP
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account not found. Please register first.",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Your email is already verified",
      });
    }

    await createAndSendOTP(normalizedEmail);

    return res.status(200).json({
      success: true,
      message: "A new OTP has been sent to your email",
    });

  } catch (error) {
    console.error("Resend OTP error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP. Please try again.",
    });
  }
};

// 4. Login student
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    user.lastLoginAt = new Date();
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: formatUserProfile(user),
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
};

// 5. Get logged-in student details
export const getMe = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: formatUserProfile(req.user),
    });
  } catch (error) {
    console.error("Get profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve profile",
    });
  }
};