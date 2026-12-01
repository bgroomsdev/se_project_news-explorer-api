require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { errors } = require("celebrate");
const mainRouter = require("./routes/index");
const { createUser, userLogin } = require("./controllers/users");
const errorHandler = require("./middlewares/error-handler");
const { validateUser, validateUserLogin } = require("./middlewares/validation");
const { requestLogger, errorLogger } = require("./middlewares/logger");
const { MONGO_URL } = require("./utils/config");

const { PORT = 3000 } = process.env;

const app = express();

mongoose.connect(MONGO_URL);

app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.post("/signin", validateUserLogin, userLogin);
app.post("/signup", validateUser, createUser);

app.use("/", mainRouter);

app.use(errorLogger);

app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is now running on port ${PORT}`);
});
