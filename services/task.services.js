const task = require("../models/task.model");

const createNewTask = async ({ newTaskData }) => {
  const newTask = await task.create(newTaskData);
  return newTask;
};

const getEveryTask = async ({ where, orderOptions }) => {
  if (orderOptions) {
    const allTask = await task.findAll({ where, order: orderOptions });
    return allTask;
  }
  const allTask = await task.findAll({ where });
  return allTask;
};

const getOneTask = async ({ where }) => {
  const singleTask = await task.findOne({ where });
  return singleTask;
};

const updateATask = async ({ updatedFields, where }) => {
  const updatedTask = await task.update(updatedFields, {
    where,
    returning: true,
  });

  return updatedTask;
};

const deleteATask = async ({ where }) => {
  const deleteRowCount = await task.destroy({ where });
  return deleteRowCount;
};

module.exports = {
  createNewTask,
  getEveryTask,
  getOneTask,
  updateATask,
  deleteATask,
};
