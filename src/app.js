import "dotenv/config";
import path from "path";
import express from "express";
import authRoutes from "./routes/authroutes.js";
import certRoutes from "./routes/certificateroutes.js";
import courseRoutes from "./routes/courseroutes.js";
import userRoutes from "./routes/userRoutes.js";
import courseAccessRoutes from "./routes/courseAccessRoutes.js";
import { startCertificateCron } from "./jobs/CertifiacteCron.js";

//  Start the cron job for certificate recovery
startCertificateCron();



const app = express();
app.use(express.json());

app.use("/certificates", express.static(path.resolve("certificates")));
app.use("/auth", authRoutes);
app.use("/certificates", certRoutes);
app.use("/courses", courseRoutes);
app.use("/users", userRoutes);
app.use("/course-access", courseAccessRoutes);

export default app;
