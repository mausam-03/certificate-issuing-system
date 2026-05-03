
import { getPrisma } from "../config/prismaclient.js";
const prisma = getPrisma();

export const enrollUser = (userId, courseId) => {
  return prisma.UserCourseAccess.upsert({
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
  return prisma.UserCourseAccess.update({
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

export const findEnrollment = (userId, courseId) => {
  return prisma.UserCourseAccess.findFirst({
    where: {
      userId,
      courseId
    }
  });
};

export const completeCourse = (accessId) => {
  return prisma.UserCourseAccess.update({
    where: {
      id: accessId
    },
    data: {
      isCompleted: true,
      completedAt: new Date()
    }
  });
};

export const getAccess = (userId, courseId) => {
  return prisma.userCourseAccess.findUnique({
    where: {
      userId_courseId: {
        userId: Number(userId),
        courseId: Number(courseId)
      }
    },
    include: {
      user: true,
      course: true
    }
  });
};

export const findRecentCompletedWithoutCertificate = async () => {
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  return prisma.userCourseAccess.findMany({
    where: {
      isCompleted: true,
      completedAt: {
        gte: twoDaysAgo
      },
      certificate: null //  no certificate yet
    },
    include: {
      user: true,
      course: true
    }
  });
};