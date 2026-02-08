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
