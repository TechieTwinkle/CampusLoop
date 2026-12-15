import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getCommunities,
  toggleJoinCommunity,
  createCommunity,
} from "../controllers/communityController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getCommunities);
router.post("/", createCommunity);
router.post("/:id/join", toggleJoinCommunity);

export default router;