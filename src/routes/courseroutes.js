import express from "express";
import {
  createCourse,
  getCourses,
  getCourse,
  updateCourse,
  deleteCourse
} from "../controllers/coursecontroller.js";

import {
  authenticate,
  authorizeAdmin
} from "../middlewares/authmiddleware.js";

const router = express.Router();

// Public (or authenticated) read
router.get("/", getCourses);
router.get("/:id", getCourse);

// ADMIN only write
router.post("/", authenticate, authorizeAdmin, createCourse);
router.put("/:id", authenticate, authorizeAdmin, updateCourse);
router.delete("/:id", authenticate, authorizeAdmin, deleteCourse);

export default router;
