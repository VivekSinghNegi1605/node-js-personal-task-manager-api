const config = require("../config/config");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { catchAsyncError } = require("../utils/catchAsyncError");
const appError = require("../utils/appError");
const { createNewUser, findSingleUser } = require("../services/auth.services");
const {
  isNull,
  isEmpty,
  isEmail,
  isPassword,
  isPasswordLength,
} = require("../utils/validation");

const generateToken = (payload) => {
  return jwt.sign(payload, config.jwtSecretKey, {
    expiresIn: config.jwtExpiresIn,
  });
};

const signup = catchAsyncError(async (req, res, next) => {
  const { username, email, password } = req.body;

  if (isNull(username) || isNull(email) || isNull(password)) {
    return next(
      new appError(
        "username, email, password, confirmPassword are required",
        400
      )
    );
  }

  if (isEmpty(username) || isEmpty(email) || isEmpty(password)) {
    return next(
      new appError(
        "username, email, password, confirmPassword can not be empty",
        400
      )
    );
  }

  if (!isEmail(email)) {
    return next(new appError("Invalid email format", 400));
  }

  if (!isPassword(password)) {
    return next(
      new appError(
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
        400
      )
    );
  }

  if (!isPasswordLength(password)) {
    return next(new appError("Password at least 8 characters long", 400));
  }

  const newPassword = bcrypt.hashSync(password, 10);

  const newUser = await createNewUser({
    username,
    email,
    password: newPassword,
  });

  if (!newUser) {
    return next(new appError("Failed to create the user", 400));
  }

  const result = newUser.toJSON();

  delete result.password;

  return res.status(201).json({
    status: "success",
    data: result,
  });
});

const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (isNull(email) || isNull(password)) {
    return next(new appError("email, password are required", 400));
  }

  if (isEmpty(email) || isEmpty(password)) {
    return next(new appError("email, password can not be empty", 400));
  }

  // if (!isEmail(email)) {
  //   return next(new appError("Invalid email format", 400));
  // }

  // if (!isPassword(password)) {
  //   return next(
  //     new appError(
  //       "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
  //       400
  //     )
  //   );
  // }

  // if (!isPasswordLength(password)) {
  //   return next(new appError("Password at least 8 characters long", 400));
  // }

  const where = {};
  where.email = email;

  const result = await findSingleUser({ where });

  const passwordCompare =
    result && (await bcrypt.compare(password, result.password));

  if (!result || !passwordCompare) {
    return next(new appError("Incorrect email or password", 401));
  }

  const token = generateToken({
    id: result.id,
  });

  return res.status(201).json({
    status: "success",
    token: token,
  });
});

module.exports = { signup, login };
