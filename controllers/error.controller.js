const appError = require("../utils/appError");

const sendErrorDev = (err, res) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";
  const message = err.message;
  const stack = err.stack;

  return res.status(statusCode).json({
    status,
    message,
    stack,
  });
};

const globalErrorHandler = (err, req, res, next) => {
  if (err.name === "JsonWebTokenError") {
    err = new appError("Invalid token", 401);
  }

  if (err.name === "SequelizeUniqueConstraintError") {
    err = new appError(err.errors[0].message, 400);
  }

  if (err.name === "SequelizeValidationError") {
    err = new appError(err.errors[0].message, 400);
  }

  return sendErrorDev(err, res);
};

module.exports = globalErrorHandler;
