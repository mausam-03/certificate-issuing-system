import * as courseAccessDao from "../dao/courseAccessDao.js";
import { getPrisma } from "../config/prismaclient.js";
const prisma = getPrisma();

export const enrollUser = async (userId, courseId) => {

  // Check if course exists
  const course = await prisma.course.findUnique({
    where: { id: Number(courseId) }
  });

  if (!course) {
    throw new Error("Course not found");
  }

  return courseAccessDao.enrollUser(userId, courseId);
};

export const removeEnrollment = async (userId, courseId) => {

  const access = await prisma.userCourseAccess.findUnique({
    where: {
      userId_courseId: {
        userId: Number(userId),
        courseId: Number(courseId)
      }
    }
  });

  if (!access) {
    throw new Error("Enrollment not found");
  }

  return courseAccessDao.removeEnrollment(userId, courseId);
};


export const markComplete = async (userId, courseId) => {

  const enrollment = await courseAccessDao.findEnrollment(userId, courseId);

  if (!enrollment) {
    throw new Error("User is not enrolled in this course");
  }

  if (enrollment.isCompleted) {
    throw new Error("Course already completed");
  }

  return courseAccessDao.completeCourse(enrollment.id);
};