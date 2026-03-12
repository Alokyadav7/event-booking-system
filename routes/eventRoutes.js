import express from "express";

import {
    createEvent,
    getEvents,
    updateEvent,
    deleteEvent
} from "../controllers/eventController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getEvents);

router.post("/", authMiddleware, adminOnly, createEvent);

router.put("/:id", authMiddleware, adminOnly, updateEvent);

router.delete("/:id", authMiddleware, adminOnly, deleteEvent);

export default router;
