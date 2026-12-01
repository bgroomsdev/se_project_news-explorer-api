const router = require("express").Router();
const {
  getArticles,
  createArticle,
  deleteArticle,
} = require("../controllers/articles");
const { validateArticle, validateId } = require("../middlewares/validation");
const auth = require("../middlewares/auth");

router.get("/", auth, getArticles);
router.post("/", auth, validateArticle, createArticle);
router.delete("/:articleId", auth, validateId, deleteArticle);

module.exports = router;
