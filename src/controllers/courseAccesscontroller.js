import * as courseAccessService from "../services/CourseAccessService.js";

export const enrollSelf = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;

    const result = await courseAccessService.enrollUser(
      userId,
      courseId
    );

    res.status(201).json({
      success: true,
      message: "Enrolled successfully",
      data: result
    });

  } catch (error) {
    next(error);
  }
};

export const removeSelfFromCourse = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;

    await courseAccessService.removeEnrollment(
      userId,
      courseId
    );

    res.status(200).json({
      success: true,
      message: "Removed from course successfully"
    });

  } catch (error) {
    next(error);
  }
};

export const markCourseComplete = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const courseId = parseInt(req.params.courseId);

    const result = await courseAccessService.markComplete(userId, courseId);

    res.json({
      message: "Course marked as completed",
      data: result
    });

  } catch (err) {
    next(err);
  }
};