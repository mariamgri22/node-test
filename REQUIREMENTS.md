# Storefront Backend Requirements

This document describes the final implemented **database schema** and **RESTful API endpoints** for the Storefront Backend API.

---

# 🗄️ Database Schema

## **users**
| Column          | Type                |
|-----------------|---------------------|
| id              | SERIAL PRIMARY KEY  |
| first_name      | VARCHAR(100)        |
| last_name       | VARCHAR(100)        |
| password_digest | VARCHAR(255)        |

---

## **products**
| Column   | Type                |
|----------|----------------------|
| id       | SERIAL PRIMARY KEY   |
| name     | VARCHAR(150)         |
| price    | NUMERIC(10, 2)       |
| category | VARCHAR(100)         |

---

## **orders**
| Column  | Type                |
|---------|----------------------|
| id      | SERIAL PRIMARY KEY   |
| status  | VARCHAR(15)          |
| user_id | INTEGER REFERENCES users(id) |

---

## **order_products**
| Column     | Type                |
|------------|----------------------|
| id         | SERIAL PRIMARY KEY   |
| quantity   | INTEGER              |
| order_id   | INTEGER REFERENCES orders(id) |
| product_id | INTEGER REFERENCES products(id) |

---

# 🧾 API Endpoints

## Users
| Method | Route        | Description                         | Auth |
|--------|--------------|-------------------------------------|------|
| POST   | /users       | Create a new user (returns JWT)     | No   |
| POST   | /users/auth  | Authenticate user (returns JWT)     | No   |
| GET    | /users       | Retrieve all users                  | Yes  |
| GET    | /users/:id   | Retrieve a user by ID               | Yes  |

---

## Products
| Method | Route          | Description               | Auth |
|--------|----------------|---------------------------|------|
| GET    | /products      | Retrieve all products     | No   |
| GET    | /products/:id  | Retrieve product by ID    | No   |
| POST   | /products      | Create a new product      | Yes  |

---

## Orders
| Method | Route                         | Description                     | Auth |
|--------|-------------------------------|---------------------------------|------|
| POST   | /orders                       | Create new order                | Yes  |
| GET    | /orders                       | List all orders                 | Yes  |
| GET    | /orders/:id                   | Get order by ID                 | Yes  |
| POST   | /orders/:id/products          | Add product to order            | Yes  |
| GET    | /orders/current/:user_id      | Get current active order        | Yes  |
| GET    | /orders/completed/:user_id    | Get completed orders for user   | Yes  |

---

# 📦 Data Shapes

## Product
```ts
{
  id?: number;
  name: string;
  price: number;
  category?: string;
}
```

## User
```ts
{
  id?: number;
  first_name: string;
  last_name: string;
  password: string;
}
```

## Order
```ts
{
  id?: number;
  status: 'active' | 'complete';
  user_id: number;
}
```

## OrderProduct
```ts
{
  id?: number;
  quantity: number;
  order_id: number;
  product_id: number;
}
```

---

# ✔ Completed Requirements
- Database created and connected
- Migrations implemented
- CRUD operations added
- JWT authentication implemented
- Full test suite covering models & endpoints
- RESTful routing structure implemented  

