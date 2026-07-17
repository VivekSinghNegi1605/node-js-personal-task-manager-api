const { Sequelize } = require("sequelize");
const config = require("../config/config");

const dbConfig = config.db;

const sequelize = new Sequelize(dbConfig);

module.exports = sequelize;
