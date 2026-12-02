# News Explorer API

Back end for the News Explorer app. It handles user registration and login, and lets signed-in users save and delete news articles.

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

    npm install
    npm run dev     # development, hot reload
    npm start       # production

The server runs on port 3000 by default.

## Deployed Project

Deployed on a [Google Cloud VM](https://newsexplorer.okzk.com)

## Links

- [Front end repository](https://github.com/bgroomsdev/se_project_news-explorer)
- [API](https://api.newsexplorer.okzk.com)
