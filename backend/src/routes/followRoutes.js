import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getCampusPeople,
  toggleFollow,
  getPendingRequests,
  respondToFollowRequest,
} from "../controllers/followController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/people", getCampusPeople);
router.get("/requests", getPendingRequests);
router.patch("/requests/:requestId", respondToFollowRequest);
router.post("/:targetUserId", toggleFollow);

export default router;