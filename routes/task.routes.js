const {
  createTask,
  getAllTask,
  getSingleTask,
  updateTask,
  deleteTask,
  getFilteredTask,
  getSortedTask,
} = require("../controllers/task.controller");
const { isTaskPresent } = require("../middleware/task.middleware");
const { authentication } = require("../middleware/auth.middleware");

const router = require("express").Router();

router.post("/", authentication, createTask);

router.get("/", authentication, getAllTask);

router.get("/filter", authentication, getFilteredTask);

router.get("/sort", authentication, getSortedTask);

router.get("/:id", authentication, getSingleTask);

router.put("/:id", authentication, isTaskPresent, updateTask);

router.delete("/:id", authentication, isTaskPresent, deleteTask);

module.exports = router;
