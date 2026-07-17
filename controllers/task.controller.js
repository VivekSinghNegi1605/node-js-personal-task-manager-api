const { catchAsyncError } = require("../utils/catchAsyncError");
const appError = require("../utils/appError");
const {
  createNewTask,
  getEveryTask,
  getOneTask,
  updateATask,
  deleteATask,
} = require("../services/task.services");
const {
  isNull,
  isEmpty,
  isIn,
  isValidDateFormat,
} = require("../utils/validation");

const createTask = catchAsyncError(async (req, res, next) => {
  const { title, description, priority, dueDate, status } = req.body;

  const userId = req.user.id;

  if (isNull(title)) {
    return next(new appError("title is required", 400));
  }

  if (isEmpty(title)) {
    return next(new appError("title can not be empty", 400));
  }

  if (priority && !isIn(["low", "medium", "high"], priority)) {
    return next(new appError("Invalid priority value", 400));
  }

  if (status && !isIn(["pending", "completed"], status)) {
    return next(new appError("Invalid status value", 400));
  }

  if (dueDate && !isValidDateFormat(dueDate)) {
    return next(new appError("Invalid date formate", 400));
  }

  const newTaskData = {
    title,
    description: description || "",
    priority: priority || "low",
    dueDate,
    status: status || "pending",
    userId,
  };

  const newTask = await createNewTask({ newTaskData });

  if (!newTask) {
    return next(new appError("Failed to create the task", 400));
  }

  return res.status(201).json({
    status: "success",
    data: newTask,
  });
});

const getAllTask = catchAsyncError(async (req, res, next) => {
  const userId = req.user.id;

  const where = {};
  where.userId = userId;

  const allTask = await getEveryTask({ where });

  if (!allTask) {
    return next(new appError("Failed to get the task", 400));
  }

  return res.status(200).json({
    status: "success",
    data: allTask,
  });
});

const getSingleTask = catchAsyncError(async (req, res, next) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  if (isNull(taskId)) {
    return next(new appError("Task ID is required", 400));
  }

  const where = {};
  where.userId = userId;
  where.id = taskId;

  const singleTask = await getOneTask({ where });

  if (!singleTask) {
    return next(new appError("Invalid task id", 400));
  }

  return res.status(200).json({
    status: "success",
    data: singleTask,
  });
});

const updateTask = catchAsyncError(async (req, res, next) => {
  const taskId = req.params.id;
  const userId = req.user.id;
  const { title, description, priority, dueDate, status } = req.body;

  const where = {};
  where.userId = userId;
  where.id = taskId;

  const updatedFields = {};

  if (title) {
    if (isNull(title) || isEmpty(title)) {
      return next(new appError("title can not be empty", 400));
    }
    updatedFields.title = title;
  }
  
  if (description) {
    updatedFields.description = description || "";
  }

  if (priority) {
    if (!isIn(["low", "medium", "high"], priority)) {
      return next(new appError("Invalid priority value", 400));
    }
    updatedFields.priority = priority;
  }

  if (dueDate) {
    if (!isValidDateFormat(dueDate)) {
      return next(new appError("Invalid date formate", 400));
    }
    updatedFields.dueDate = dueDate;
  }

  if (status) {
    if (status && !isIn(["pending", "completed"], status)) {
      return next(new appError("Invalid status value", 400));
    }
    updatedFields.status = status;
  }

  if (Object.keys(updatedFields).length === 0) {
    return next(new appError("No valid fields to update", 400));
  }

  const [updatedRowCount, updatedTasks] = await updateATask({
    updatedFields,
    where,
  });

  if (updatedRowCount === 0) {
    return next(new appError("Failed to update task", 400));
  }

  return res.status(200).json({
    status: "success",
    data: updatedTasks,
  });
});

const deleteTask = catchAsyncError(async (req, res, next) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  if (isNull(taskId)) {
    return next(new appError("Task ID is required", 400));
  }

  const where = {};
  where.userId = userId;
  where.id = taskId;

  const deleteRowCount = await deleteATask({ where });

  if (deleteRowCount === 0) {
    return next(new appError("Failed to delete task", 400));
  }

  return res.status(200).json({
    status: "success",
    message: "Task deleted successfully",
  });
});

const getFilteredTask = catchAsyncError(async (req, res, next) => {
  const userId = req.user.id;
  const { priority, dueDate, status } = req.query;

  const where = {};
  where.userId = userId;

  if (priority) {
    if (!isIn(["low", "medium", "high"], priority)) {
      return next(new appError("Invalid priority value", 400));
    }
    where.priority = priority;
  }

  if (dueDate) {
    where.dueDate = new Date(dueDate);
  }

  if (status) {
    if (!isIn(["pending", "completed"], status)) {
      return next(new appError("Invalid status value", 400));
    }

    where.status = status;
  }
  console.log(where);

  if (Object.keys(where).length === 1) {
    return next(new appError("No valid fields to filter", 400));
  }

  const allTask = await getEveryTask({ where });

  if (!allTask) {
    return next(new appError("Failed to get the task", 400));
  }

  return res.status(200).json({
    status: "success",
    data: allTask,
  });
});

const getSortedTask = catchAsyncError(async (req, res, next) => {
  const userId = req.user.id;
  const { priority, dueDate } = req.query;

  const where = {};
  where.userId = userId;

  const orderOptions = [];

  if (priority) {
    if (!isIn(["asc", "ASC", "desc", "DESC"], priority)) {
      return next(new appError("Invalid order", 400));
    }
    orderOptions.push(["priority", priority]);
  }

  if (dueDate) {
    if (!isIn(["asc", "ASC", "desc", "DESC"], dueDate)) {
      return next(new appError("Invalid order", 400));
    }
    orderOptions.push(["dueDate", dueDate]);
  }

  if (orderOptions.length === 0) {
    return next(new appError("No valid fields to sort", 400));
  }

  const allTask = await getEveryTask({ where, orderOptions });

  if (!allTask) {
    return next(new appError("Failed to get the task", 400));
  }

  return res.status(200).json({
    status: "success",
    data: allTask,
  });
});

module.exports = {
  createTask,
  getAllTask,
  getSingleTask,
  updateTask,
  deleteTask,
  getFilteredTask,
  getSortedTask,
};
