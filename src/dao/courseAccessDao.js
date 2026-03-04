
import { getPrisma } from "../config/prismaclient.js";
const prisma = getPrisma();

export const enrollUser = (userId, courseId) => {
  return prisma.userCourseAccess.upsert({
    where: {
      userId_courseId: {
        userId: Number(userId),
        courseId: Number(courseId)
      }
    },
    update: {
      isEnrolled: true,
      enrolledAt: new Date()
    },
    create: {
      userId: Number(userId),
      courseId: Number(courseId),
      isEnrolled: true
    }
  });
};
export const removeEnrollment = (userId, courseId) => {
  return prisma.userCourseAccess.update({
    where: {
      userId_courseId: {
        userId: Number(userId),
        courseId: Number(courseId)
      }
    },
    data: {
      isEnrolled: false
    }
  });
};