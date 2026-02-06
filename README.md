## Storefront Backend API

This project is a **Node.js + Express + TypeScript** backend for an online storefront.  
It provides a secure REST API for **users**, **products**, and **orders**, backed by **PostgreSQL** with migrations, JWT-based authentication, and schema validation using **Zod**.

---

## Features

- **Users**
  - Register and authenticate users with hashed passwords (bcrypt)
  - Issue **JWT tokens** for authenticated requests
- **Products**
  - CRUD-style product listing and creation
  - Public product catalogue access
- **Orders**
  - Create orders for users
  - Add products to orders
  - Fetch current / completed orders by user
- **Validation**
  - All request bodies and route params validated with **Zod** (`validation` middleware)
- **Database**
  - PostgreSQL schema managed with `db-migrate`
  - Seed script to create demo users and products

---

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express
- **Database**: PostgreSQL
- **Migrations**: `db-migrate`, `db-migrate-pg`
- **Auth**: JWT (`jsonwebtoken`) + bcrypt
- **Validation**: Zod

---

## Getting Started

### 1. Environment variables

Create a `.env` file in the project root with at least:

```bash
POSTGRES_HOST=localhost
POSTGRES_DB=storefront
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
BCRYPT_PASSWORD=your-pepper
SALT_ROUNDS=10
TOKEN_SECRET=your-jwt-secret
ENV=dev
PORT=3000
```

> The app uses `src/config/env.ts` to validate that these variables are present and valid on startup.

### 2. Run PostgreSQL with Docker

```bash
docker compose up -d
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run database migrations

```bash
npm run migrate
```

### 5. (Optional) Seed demo data

This inserts a couple of users and products using the `UserStore` and `ProductStore`.

```bash
npm run seed
```

### 6. Start the server

For development with auto-reload:

```bash
npm run watch
```

Or run the TypeScript server directly:

```bash
npm start
```

By default, the API listens on `http://localhost:3000`.

---

## Authentication

- **Register** a user via `POST /users` to receive a JWT in the response.
- **Authenticate** via `POST /users/auth` (email/username is `first_name` in this simple demo).
- For routes requiring auth (see tables below), send:

```http
Authorization: Bearer <token>
```

---

## API Routes

This is a summary of the main routes. A more detailed version (including DB schema and type shapes) is in `REQUIREMENTS.md`.

### Users

| Method | Route       | Description                         | Auth |
|--------|------------|-------------------------------------|------|
| POST   | `/users`   | Create a new user (returns JWT)     | No   |
| POST   | `/users/auth` | Authenticate user (returns JWT)  | No   |
| GET    | `/users`   | Retrieve all users                  | Yes  |
| GET    | `/users/:id` | Retrieve a user by ID             | Yes  |

### Products

| Method | Route            | Description             | Auth |
|--------|------------------|-------------------------|------|
| GET    | `/products`      | Retrieve all products   | No   |
| GET    | `/products/:id`  | Retrieve product by ID  | No   |
| POST   | `/products`      | Create a new product    | Yes  |

### Orders

| Method | Route                           | Description                        | Auth |
|--------|---------------------------------|------------------------------------|------|
| POST   | `/orders`                       | Create new order                   | Yes  |
| GET    | `/orders`                       | List all orders                    | Yes  |
| GET    | `/orders/:id`                   | Get order by ID                    | Yes  |
| POST   | `/orders/:id/products`          | Add product to order               | Yes  |
| GET    | `/orders/current/:user_id`      | Get current active order for user  | Yes  |
| GET    | `/orders/completed/:user_id`    | Get completed orders for user      | Yes  |

---

## Validation (Zod)

Request validation lives in `src/middleware/validation.ts` and uses Zod schemas.  
Routes use these middlewares, for example:

- `validateUser` for `POST /users`
- `validateAuth` for `POST /users/auth`
- `validateProduct` for `POST /products`
- `validateOrder` for `POST /orders`
- `validateOrderProduct` for `POST /orders/:id/products`
- `validateId('user_id')` etc. for path params

Any validation failure is converted into a JSON error response by the central `errorHandler` middleware.

---

## Running Tests

Tests (models + endpoints) live under `spec/` and use Jasmine:

```bash
npm test
```

The test script automatically runs migrations for the test database before executing the suite.

---

## Project Structure

```text
src/
  config/       # env validation + config
  database.ts   # pg Pool setup
  handlers/     # Express route handlers (users, products, orders)
  middleware/   # auth, validation (Zod), error handlers
  models/       # data access layer for users, products, orders
  utils/        # logger, helpers
  server.ts     # Express app bootstrap
  seed.ts       # Demo data seeding script
```

`migrations/` contains `db-migrate` migration files and SQL for the schema defined in `REQUIREMENTS.md`.
