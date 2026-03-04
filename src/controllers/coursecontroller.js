import * as courseDao from "../dao/coursedao.js";

export const createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const course = await courseDao.createCourse({
      title,
      description
    });

    return res.status(201).json(course);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

export const getCourses = async (req, res, next) => {
  try {
    const courses = await courseDao.getAllCourses();

    return res.status(200).json({
      success: true,
      data: courses
    });

  } catch (error) {
    next(error);
  }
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
