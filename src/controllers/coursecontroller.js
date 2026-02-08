import * as courseDao from "../dao/coursedao.js";

export const createCourse = async ({ title, description }) => {
  if (!title) throw new Error("Title is required");

  return courseDao.createCourse({
    title,
    description
  });
};

export const getCourses = () => {
  return courseDao.getAllCourses();
};

export const getCourse = async (id) => {
  const course = await courseDao.getCourseById(id);
  if (!course) throw new Error("Course not found");
  return course;
};

export const updateCourse = async (id, data) => {
  await getCourse(id); // ensure exists
  return courseDao.updateCourse(id, data);
};

export const deleteCourse = async (id) => {
  await getCourse(id);
  return courseDao.deleteCourse(id);
};
