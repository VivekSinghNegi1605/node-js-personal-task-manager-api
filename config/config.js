require("dotenv").config({ path: `${process.cwd()}/.env` });

const config = {
  port: process.env.PORT || 8080,
  origin: process.env.ORIGIN,
  jwtSecretKey: process.env.JWT_SECRET_KEY,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  db: {
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB,
  },
};

module.exports = config;
