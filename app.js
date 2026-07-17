const config = require("./config/config");
const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/auth.routes");
const taskRouter = require("./routes/task.routes");
const { catchAsyncError } = require("./utils/catchAsyncError");
const globalErrorHandler = require("./controllers/error.controller");
const appError = require("./utils/appError");

const app = express();

const ORIGIN = config.origin;

let corsOptions = {
  origin: ORIGIN,
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/task", taskRouter);

app.all(
  "*",
  catchAsyncError((req, res, next) => {
    throw new appError(`Can't find ${req.originalUrl} on this server`, 404);
  })
);

app.use(globalErrorHandler);

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
