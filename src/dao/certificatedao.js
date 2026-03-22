import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();
export const issueCertificate = (data) => {
  return prisma.certificate.create({ data });
};

export const getUserCertificates = (userId) => {
  return prisma.certificate.findMany({
    where: { userId },
    include: { course: true }
  });
};
export const findByAccessId = (accessId) => {
  return prisma.certificate.findUnique({
    where: { accessId }
  });
};

export const createCertificate = (data) => {
  return prisma.certificate.create({
    data
  });
};