import express from "express";
import { authenticate } from "../middlewares/authmiddleware.js";
import {
  enrollSelf,
  removeSelfFromCourse
} from "../controllers/courseAccesscontroller.js";

const router = express.Router();

// Enroll logged-in user
router.post("/:courseId/enroll", authenticate, enrollSelf);

// Remove logged-in user
router.delete("/:courseId/enroll", authenticate, removeSelfFromCourse);

export default router;  