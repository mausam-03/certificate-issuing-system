import crypto from "crypto";
import { issueCertificate } from "../dao/certificatedao.js";
import { generateCertificatePDF } from "../utils/pdfgeneration.js";
import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();

export const generateCertificate = async ({ userId, courseId }) => {

  //  check user
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new Error("User not found");
  }

  // check course
  const course = await prisma.course.findUnique({
    where: { id: courseId }
  });

  if (!course) {
    throw new Error("Course not found");
  }

  // check enrollment
  const access = await prisma.userCourseAccess.findFirst({
    where: {
      userId,
      courseId
    }
  });

  if (!access) {
    throw new Error("User not enrolled in this course");
  }

  // check completion
  if (!access.isCompleted) {
    throw new Error("Course not completed yet");
  }

  // prevent duplicate certificate
  const existing = await prisma.certificate.findUnique({
    where: {
      accessId: access.id
    }
  });

  if (existing) {
    return existing;
  }

  // generate certificate id
  const certificateId = crypto.randomUUID();

  // generate PDF
  const pdfUrl = await generateCertificatePDF({
    name: user.name,
    course: course.title,
    certificateId,
    issuedAt: new Date().toDateString()
  });

  // store certificate
  const certificate = await prisma.certificate.create({
    data: {
      certificateId,
      userId,
      courseId,
      accessId: access.id,
      pdfUrl
    }
  });

  return certificate;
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
    certificateId: certificate.certificateId
  };
};