# News Explorer API

Back end for the News Explorer app. It handles user registration and login, and lets signed-in users save and delete news articles.

## Deployed Project

Deployed on a [Google Cloud VM](https://newsexplorer.okzk.com)

## Technologies

- Node.js and Express
- MongoDB and Mongoose
- JWT authentication, bcrypt password hashing
- celebrate/Joi request validation
- winston request and error logging (JSON)

## Routes

| Method | Route                | Auth | Description                             |
| ------ | -------------------- | ---- | --------------------------------------- |
| POST   | /signup              | No   | Create a user (email, password, name)   |
| POST   | /signin              | No   | Log in, returns a JWT                   |
| GET    | /users/me            | Yes  | Get the logged-in user's email and name |
| GET    | /articles            | Yes  | Get all articles saved by the user      |
| POST   | /articles            | Yes  | Save an article                         |
| DELETE | /articles/:articleId | Yes  | Delete an article you saved             |

Protected routes need the header `Authorization: Bearer <token>`.

## Running locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally. By default the server connects to `mongodb://127.0.0.1:27017/news_explorer_db`.

3. (Optional) Create a `.env` file in the project root to override the defaults:

   ```
   JWT_SECRET=your-secret-here
   MONGO_URL=mongodb://127.0.0.1:27017/news_explorer_db
   PORT=3000
   ```

   Without a `.env`, the server uses a development secret and the defaults above. Always set your own `JWT_SECRET` in production.

4. Start the server:

   ```bash
   npm run dev     # development, hot reload
   npm start       # production
   ```

## Deployment

The API runs on a Google Cloud VM. nginx proxies `api.newsexplorer.okzk.com` to the Node server on port 3002, and pm2 keeps it running. HTTPS certificates come from Let's Encrypt.

## Links

- [Front end repository](https://github.com/bgroomsdev/se_project_news-explorer)
- [API](https://api.newsexplorer.okzk.com)
