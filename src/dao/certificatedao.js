import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();
export const issueCertificate = (data) => {
  return prisma.certificate.create({ data });
};

export const getUserCertificates = async (userId, page, limit) => {

  const skip = (page - 1) * limit;

  //  Fetch paginated data
  const certificates = await prisma.certificate.findMany({
    where: {
      userId: Number(userId)
    },
    skip,
    take: limit,
    orderBy: {
      issuedAt: "desc" // important for pagination
    },
    include: {
      course: true
    }
  });

  // Get total count
  const total = await prisma.certificate.count({
    where: {
      userId: Number(userId)
    }
  });

  return {
    data: certificates,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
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