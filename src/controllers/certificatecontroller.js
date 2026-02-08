import * as certService from "../services/certificateservice.js";
import { getUserCertificates } from "../dao/certificatedao.js";

export const issue = async (req, res) => {
  try {
    const { userId, courseId } = req.body;
    const cert = await certService.generateCertificate({ userId, courseId });
    res.status(201).json(cert);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
export const myCertificates = async (req, res) => {
  const certs = await getUserCertificates(req.user.userId);
  res.json(certs);
};
    