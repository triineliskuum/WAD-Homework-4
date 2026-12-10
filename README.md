# WAD-Homework-4

## Technologies

- Vue.js 3
- Vue Router
- Node.js
- Express.js
- PostgreSQL
- JWT
- bcrypt

## Project setup

### Backend

1. Create a PostgreSQL database named `wad_homework4`.
2. Open the backend directory.
3. Run `npm ci`.
4. Create a `.env` file based on `.env.example`.
5. Set your PostgreSQL credentials and generate your own JWT secret.
6. Run `npx nodemon server.js`.

The required database tables are created automatically.

Backend: http://localhost:3000

### Frontend

1. Open the frontend directory.
2. Run `npm ci`.
3. Run `npm run serve`.

Frontend: http://localhost:8080

## Database structure

| Table | Columns |
|---|---|
| users | id, email, password |
| posts | id, body, date |

Passwords must be stored as bcrypt hashes.

## Planned API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a user |
| POST | /auth/login | Log in |
| POST | /auth/logout | Log out |
| GET | /auth/authenticated | Check authentication |
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create a post |
| DELETE | /api/posts | Delete all posts |
| GET | /api/posts/:id | Get a specific post |
| PUT | /api/posts/:id | Update a post |
| DELETE | /api/posts/:id | Delete a post |

All post endpoints must require JWT authentication. JWT authentication uses HTTP-only cookies.

## Git workflow

Each team member works on a separate feature branch.

- `main` – shared working version
- `feature/auth` – authentication
- `feature/home` – homepage and adding posts
- `feature/posts` – individual post management and navigation

Changes are merged into main through pull requests.

Never commit `.env` files or `node_modules` directories.