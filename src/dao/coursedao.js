import { getPrisma } from "../config/prismaclient.js";

const prisma = getPrisma();

export const createCourse = (data) => {
  return prisma.course.create({ data });
};

export const getAllCourses = () => {
  return prisma.course.findMany();
};

export const getCourseById = (id) => {
  return prisma.course.findUnique({
    where: { id }
  });
};

export const updateCourse = (id, data) => {
  return prisma.course.update({
    where: { id },
    data
  });
};

export const deleteCourse = (id) => {
  return prisma.course.delete({
    where: { id }
  });
};
