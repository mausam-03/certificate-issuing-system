import crypto from "crypto";
import { issueCertificate } from "../dao/certificatedao.js";
import { generateCertificatePDF } from "../utils/pdfgeneration.js";
import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();

export const generateCertificate = async ({ userId, courseId }) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const course = await prisma.course.findUnique({ where: { id: courseId } });

  if (!user || !course) {
    throw new Error("Invalid user or course");
  }

  const certificateId = crypto.randomUUID();

  const pdfUrl = await generateCertificatePDF({
    name: user.name,
    course: course.title,
    certificateId,
    issuedAt: new Date().toDateString()
  });

  return issueCertificate({
    certificateId,
    userId,
    courseId,
    pdfUrl
  });
};
