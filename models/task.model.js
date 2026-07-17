"use strict";

const { DataTypes } = require("sequelize");
const sequelize = require("./dbConnection");

const task = sequelize.define(
  "tasks",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "title can not be null",
        },
        notEmpty: {
          msg: "title can not be empty",
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    priority: {
      type: DataTypes.ENUM("low", "medium", "high"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["low", "medium", "high"]],
          msg: "priority value must be low, medium and high",
        },
      },
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notNull: {
          msg: "dueDate can not be null",
        },
        notEmpty: {
          msg: "dueDate can not be empty",
        },
      },
    },
    status: {
      type: DataTypes.ENUM("pending", "completed"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["pending", "completed"]],
          msg: "status value must be pending or completed",
        },
      },
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "user",
        key: "id",
      },
      onDelete: "CASCADE",
      validate: {
        notNull: {
          msg: "userId can not be null",
        },
        notEmpty: {
          msg: "userId can not be empty",
        },
      },
    },
  }
);

module.exports = task;
