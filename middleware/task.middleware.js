const { catchAsyncError } = require("../utils/catchAsyncError");
const appError = require("../utils/appError");
const { getOneTask } = require("../services/task.services");

const isTaskPresent = catchAsyncError(async (req, res, next) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  const where = { userId, id: taskId };

  const taskToDelete = await getOneTask({ where });

  if (!taskToDelete) {
    return next(new appError("Task not found", 404));
  }

  return next();
});

module.exports = { isTaskPresent };
