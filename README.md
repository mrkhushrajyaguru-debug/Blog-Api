# Blog API - Node.js and Express

Week 9 project: Node.js and Backend Development

This project is a REST API for a blogging platform, built with Node.js and Express. Users can register and log in with JWT authentication, then create, read, update and delete blog posts and comments. The API also supports likes, tags, search and pagination.

It includes request validation, central error handling, request logging, rate limiting and security headers. The API is documented with Swagger and a Postman collection.

## What the API does

- User registration and login.
- JWT authentication for protected routes.
- Create, read, update and delete blog posts.
- Create, read, update and delete comments on posts.
- Like and unlike posts.
- Tags on posts.
- Search and pagination on the post list.
- Only the author of a post or comment can change or delete it.
- Validation of every request body before it reaches the controller.
- Clear error responses with the right HTTP status code.
- Request logging.
- Rate limiting to slow down repeated requests.
- Security headers with Helmet and CORS settings.
- Interactive API documentation at `/api-docs`.

## Topics covered

| Topic | How it is used in the project |
| --- | --- |
| Node.js basics | Modules, environment variables and the event loop behind an async server. |
| Express setup | One `app.js` that sets up middleware and routes, and a `server.js` that starts the server. |
| Routing | Separate route files for auth, posts and comments. |
| Middleware | Authentication, validation, logging, error handling and rate limiting are all middleware. |
| Authentication | Passwords hashed with bcrypt. Login returns a JWT that must be sent with protected requests. |
| Error handling | A custom `ApiError` class and one error handler for the whole app. |
| API documentation | OpenAPI (Swagger) spec served at `/api-docs`, plus a Postman collection. |
| Configuration | Settings come from a `.env` file, with an `.env.example` as a template. |

## Project structure

```
blog-api/
├── server.js
├── src/
│   ├── app.js
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── validators/
│   ├── utils/
│   └── docs/
├── data/
├── tests/
├── public/
├── postman-collection.json
├── .env.example
├── package.json
└── README.md
```

| Folder or file | Purpose |
| --- | --- |
| `server.js` | Starts the server. |
| `src/app.js` | Sets up Express, middleware and routes. |
| `src/config/` | Reads settings from environment variables. |
| `src/controllers/` | The logic for auth, posts and comments. |
| `src/routes/` | Connects each URL to its controller and middleware. |
| `src/middleware/` | Auth check, validation, logging and error handling. |
| `src/models/` | How users, posts and comments are stored and read. |
| `src/validators/` | Rules for what each request body must contain. |
| `src/utils/` | Shared helpers, including the `ApiError` class. |
| `src/docs/` | The Swagger (OpenAPI) specification. |
| `data/` | Seed data for testing the API. |
| `tests/` | Automated tests. |
| `postman-collection.json` | Ready-made requests for Postman. |

## How a request is handled

1. A request arrives, for example to create a post.
2. Logging middleware records it.
3. The rate limiter checks the request is not too frequent.
4. The auth middleware checks the JWT and finds the user.
5. The validation middleware checks the request body.
6. The controller creates the post and sends the response.
7. If anything fails, the error handler sends back a clear error with the right status code.

## Main endpoints

| Area | What it covers |
| --- | --- |
| Auth | Register, log in, get the current user |
| Posts | List with search and pagination, get one, create, update, delete, like |
| Comments | List comments on a post, add, edit, delete |

Full details for every endpoint, with example requests and responses, are in Swagger at `/api-docs` and in the Postman collection.

## Tests

There are 43 automated tests written with Jest and Supertest. They cover registration and login, protected routes, post and comment CRUD, permissions, validation and error responses.
