const Article = require("../models/article");
const BadRequestError = require("../errors/BadRequestError");
const ForbiddenError = require("../errors/ForbiddenError");
const NotFoundError = require("../errors/NotFoundError");

const getArticles = (req, res, next) => {
  Article.find({ owner: req.user._id })
    .then((articles) => res.send(articles))
    .catch(next);
};

const createArticle = (req, res, next) => {
  const { keyword, title, text, date, source, link, image } = req.body;

  Article.create({
    keyword,
    title,
    text,
    date,
    source,
    link,
    image,
    owner: req.user._id,
  })
    .then((article) => {
      const articleObj = article.toObject();
      delete articleObj.owner;
      res.status(201).send(articleObj);
    })
    .catch((err) => {
      if (err.name === "ValidationError") {
        return next(new BadRequestError("Invalid data provided."));
      }
      return next(err);
    });
};

const deleteArticle = (req, res, next) => {
  const { articleId } = req.params;

  Article.findById(articleId)
    .select("+owner")
    .orFail()
    .then((article) => {
      if (article.owner.toString() !== req.user._id) {
        return Promise.reject(
          new ForbiddenError("You cannot delete another user's article.")
        );
      }
      return article
        .deleteOne()
        .then(() => res.send({ message: "Article deleted." }));
    })
    .catch((err) => {
      if (err.name === "CastError") {
        return next(new BadRequestError("Invalid data provided."));
      }
      if (err.name === "DocumentNotFoundError") {
        return next(new NotFoundError("Article not found."));
      }
      return next(err);
    });
};

module.exports = { getArticles, createArticle, deleteArticle };
