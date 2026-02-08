import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();
export const findUserByEmail = (email) => {
  return prisma.user.findUnique({ where: { email } });
};

export const createUser = (data) => {
  return prisma.user.create({ data });
};
