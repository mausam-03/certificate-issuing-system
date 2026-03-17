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
export const generateCertificate = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const courseId = parseInt(req.params.courseId);

    const certificate = await certificateService.generate(userId, courseId);

    res.status(201).json({
      message: "Certificate generated successfully",
      data: certificate
    });

  } catch (err) {
    next(err);
  }
};

export const verifyCertificate = async (req, res, next) => {
  try {
    const { certificateId } = req.params;

    const result = await certService.verify(certificateId);

    res.json({
      verified: true,
      data: result
    });

  } catch (err) {
    res.status(404).json({
      verified: false,
      error: err.message
    });
  }
};