import express from "express";
import {
  adminCreate,
  getUsers,
  getUser,
  getMyEnrollments
} from "../controllers/userController.js";

import {
  authenticate,
  authorizeAdmin
} from "../middlewares/authmiddleware.js";

const router = express.Router();


// ADMIN only
router.post("/", authenticate, authorizeAdmin, adminCreate);
router.get("/", authenticate, authorizeAdmin, getUsers);
router.get("/:id", authenticate, authorizeAdmin, getUser);
router.get("/me/enrollments", authenticate, getMyEnrollments); 

export default router;
