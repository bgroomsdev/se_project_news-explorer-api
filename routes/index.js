const router = require("express").Router();
const userRouter = require("./users");
const articlesRouter = require("./articles");
const NotFoundError = require("../errors/NotFoundError");

router.use("/users", userRouter);
router.use("/articles", articlesRouter);

router.use((req, res, next) => {
  next(new NotFoundError("Requested resource not found"));
});

module.exports = router;
