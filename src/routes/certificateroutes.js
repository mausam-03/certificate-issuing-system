import express from "express";
import { issue, myCertificates ,verifyCertificate} from "../controllers/certificatecontroller.js";
import { authenticate, authorizeAdmin } from "../middlewares/authmiddleware.js";

const router = express.Router();

router.post("/", authenticate, authorizeAdmin, issue);
router.get("/me", authenticate, myCertificates);
router.get("/verify/:certificateId", verifyCertificate);

export default router;
