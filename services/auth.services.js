const user = require("../models/user.model");

const createNewUser = async ({
  username,
  email,
  password,
  confirmPassword,
}) => {
  const newUser = await user.create({
    username: username,
    email: email,
    password: password,
  });

  return newUser;
};

const findSingleUser = async ({ where }) => {
  const singleUser = await user.findOne({ where });
  return singleUser;
};

const findById = async (id) => {
  const freshUser = await user.findByPk(id);
  return freshUser;
};

module.exports = { createNewUser, findSingleUser, findById };
