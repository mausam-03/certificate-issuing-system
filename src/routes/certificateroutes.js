import express from "express";
import { issue, myCertificates } from "../controllers/certificatecontroller.js";
import { authenticate, authorizeAdmin } from "../middlewares/authmiddleware.js";

const router = express.Router();

router.post("/", authenticate, authorizeAdmin, issue);
router.get("/me", authenticate, myCertificates);

export default router;
