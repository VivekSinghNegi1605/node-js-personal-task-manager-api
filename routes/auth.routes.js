const { signup, login } = require("../controllers/auth.controller");

const router = require("express").Router();

router.post("/register", signup);

router.post("/login", login);

module.exports = router;
