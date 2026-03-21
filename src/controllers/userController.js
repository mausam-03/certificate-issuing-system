import * as userService from "../services/userService.js";



export const adminCreate = async (req, res) => {
  try {
    const user = await userService.adminCreateUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getUsers = async (_req, res) => {
  const users = await userService.listUsers();
  res.json(users);
};

export const getUser = async (req, res) => {
  try {
    const user = await userService.getUser(Number(req.params.id));
    res.json(user);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};
export const getMyEnrollments = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const enrollments = await userService.getEnrollments(userId);

    res.json({
      count: enrollments.length,
      data: enrollments
    });

  } catch (err) {
    next(err);
  }
};