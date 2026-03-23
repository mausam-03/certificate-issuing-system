import crypto from "crypto";
import * as certificatedao from "../dao/certificatedao.js";
import { generateCertificatePDF } from "../utils/pdfgeneration.js";
import { getPrisma } from "../config/prismaclient.js";
import { nanoid } from "nanoid";
import { sendCertificateEmail } from "../utils/emailService.js";

const prisma = getPrisma();

export const generateCertificate = async ({ userId, courseId }) => {

  // 1️ Get user course access
  const access = await courseAccessDao.getAccess(userId, courseId);

  if (!access) {
    throw new Error("User not enrolled in course");
  }

  if (!access.isCompleted) {
    throw new Error("Course not completed yet");
  }

  // 2️Prevent duplicate certificate
  const existing = await certificatedao.findByAccessId(access.id);

  if (existing) {
    return existing; // Return existing instead of creating new
  }

  // 3 Generate unique certificate ID
  const certificateId = `CERT-${nanoid(8)}`;

  // 4️Generate PDF
  const pdfUrl = await generateCertificatePDF({
    name: access.user.name,
    course: access.course.title,
    certificateId,
    issuedAt: new Date().toDateString()
  });

  // 5️ Save certificate in DB
  try {
    const cert = await certificatedao.issueCertificate({
      certificateId,
      userId,
      courseId,
      accessId: access.id,
      pdfUrl
    });
    
    await sendCertificateEmail({
    to: access.user.email,
    name: access.user.name,
    course: access.course.title,
    certificateId,
    pdfPath: pdfUrl
   });

    return cert;

  } catch (err) {

    // Handle race condition (double request)
    if (err.code === "P2002") {
      return await certificatedao.findByAccessId(access.id);
    }

    throw err;
  }
};
export const verify = async (certificateId) => {

  const certificate = await prisma.certificate.findUnique({
    where: { certificateId },
    include: {
      user: true,
      course: true
    }
  });

  if (!certificate) {
    throw new Error("Invalid certificate");
  }

  return {
    name: certificate.user.name,
    email: certificate.user.email, // optional
    course: certificate.course.title,
    issuedAt: certificate.issuedAt,
    certificateId: certificate.certificateId,
    pdfUrl: certificate.pdfUrl
  };
};