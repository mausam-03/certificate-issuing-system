import * as certService from "../services/certificateservice.js";
import { getUserCertificates } from "../dao/certificatedao.js";

export const issue = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.body;

    const cert = await certService.generateCertificate({ userId, courseId });

    res.status(200).json({
      success: true,
      message: "Certificate issued successfully",
      data: cert
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      error: err.message
    });
  }
};
export const myCertificates = async (req, res) => {
  try {
    const userId = req.user.id; 

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const result = await getUserCertificates(userId, page, limit);

    res.json({
      success: true,
      ...result
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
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