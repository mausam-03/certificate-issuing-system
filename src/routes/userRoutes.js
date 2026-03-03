import express from "express";
import {
  adminCreate,
  getUsers,
  getUser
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

export default router;
