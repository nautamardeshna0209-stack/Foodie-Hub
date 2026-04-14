# Online Food Order (Mini Version)

A full-stack mini online food ordering system with a responsive React UI (client + admin), secure authentication, role-based access, and database-backed food/order management.

## Features

- User registration/login with JWT authentication
- Password hashing using `bcryptjs`
- Role-based access control (`customer`, `admin`)
- Customer UI:
  - View food items
  - Add to cart
  - Place order (no payment gateway)
  - View personal order history
- Admin UI:
  - Add food items
  - Enable/disable menu items
  - View all orders
  - Update order status
- Backend tables:
  - `food_items`
  - `orders`
  - `order_items`
  - `users`

## Tech Stack

- Frontend: React, React Router, Vite
- Backend: Node.js, Express
- Database: SQLite
- Security: JWT + bcrypt password hashing + protected routes + env variables

## Project Structure

- `frontend` - React client/admin app
- `backend` - Express API + SQLite schema

## Setup Instructions

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs at `http://localhost:5001`.

Default admin credentials (seeded on first run):

- Email: `admin@foodiehub.com`
- Password: `Admin@123`

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Summary

- `POST /api/auth/register` - customer register
- `POST /api/auth/login` - login
- `GET /api/foods` - list active foods
- `GET /api/foods/admin/all` - admin list all foods
- `POST /api/foods` - admin create food
- `PUT /api/foods/:id` - admin update food
- `DELETE /api/foods/:id` - admin delete food
- `POST /api/orders` - place order
- `GET /api/orders/me` - customer orders
- `GET /api/orders/admin/all` - admin orders
- `PATCH /api/orders/admin/:id/status` - admin status update

## Submission Checklist Alignment

- React component-based frontend (client + admin)
- Responsive UI, form validation, routing using React Router
- Node.js + Express REST APIs
- Database modeling and CRUD operations
- JWT auth, bcrypt hashing, role-based access, env variable usage
- Ready for source ZIP + GitHub upload + deployment
