import bcrypt from "bcrypt";
import * as userDao from "../dao/userDao.js";



export const adminCreateUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  return userDao.createUser({
    name,
    email,
    password: hashedPassword,
    role
  });
};

export const listUsers = () => {
  return userDao.getAllUsers();
};

export const getUser = async (id) => {
  const user = await userDao.getUserById(id);
  if (!user) throw new Error("User not found");
  return user;
};
export const getEnrollments = async (userId) => {

  const enrollments = await prisma.userCourseAccess.findMany({
    where: {
      userId
    },
    include: {
      course: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return enrollments.map(e => ({
    courseId: e.course.id,
    title: e.course.title,
    isCompleted: e.isCompleted,
    enrolledAt: e.createdAt
  }));
};