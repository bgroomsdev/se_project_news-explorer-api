const { JWT_SECRET = "dev-secret-key" } = process.env;
const { MONGO_URL = "mongodb://127.0.0.1:27017/news_explorer_db" } =
  process.env;

module.exports = {
  JWT_SECRET,
  MONGO_URL,
};
