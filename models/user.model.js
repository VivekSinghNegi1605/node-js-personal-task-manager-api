"use strict";

const bcrypt = require("bcrypt");
const { DataTypes } = require("sequelize");
const sequelize = require("./dbConnection");
const task = require("./task.model");

const user = sequelize.define(
  "users",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: {
          msg: "username can not be null",
        },
        notEmpty: {
          msg: "username can not be empty",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: {
          msg: "email can not be null",
        },
        notEmpty: {
          msg: "email can not be empty",
        },
        isEmail: {
          msg: "Invalid email id",
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "password can not be null",
        },
        notEmpty: {
          msg: "password can not be empty",
        },
      },
    },
  }
);

user.hasMany(task, { foreignKey: "userId" });
task.belongsTo(user, {
  foreignKey: "userId",
});

module.exports = user;
