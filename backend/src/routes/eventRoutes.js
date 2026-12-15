import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getEvents,
  toggleEventRsvp,
  createEvent,
} from "../controllers/eventController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getEvents);
router.post("/", createEvent);
router.post("/:id/rsvp", toggleEventRsvp);

export default router;