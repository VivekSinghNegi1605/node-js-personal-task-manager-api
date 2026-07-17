const config = require("../config/config");
const jwt = require("jsonwebtoken");
const { catchAsyncError } = require("../utils/catchAsyncError");
const appError = require("../utils/appError");
const { findById } = require("../services/auth.services");

const authentication = catchAsyncError(async (req, res, next) => {
  let idToken = "";
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    idToken = req.headers.authorization.split(" ")[1];
  }

  if (!idToken) {
    return next(new appError("Please login to get access"));
  }

  const tokenDetail = jwt.verify(idToken, config.jwtSecretKey);

  const freshUser = await findById(tokenDetail.id);

  if (!freshUser) {
    return next(new appError("User no longer exists", 404));
  }

  req.user = freshUser;
  return next();
});

module.exports = { authentication };
