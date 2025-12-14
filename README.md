# Sweet Shop Management System

# Project Deployed Link :
 


A full-stack Sweet Shop Management System built using Node.js, Express, MongoDB, and React, following strict Test-Driven Development (TDD) practices for the backend and a clean, modern UI for the frontend.

This application allows users to browse, search, add sweets to cart, and purchase, while admin users can manage inventory through a dedicated inventory management interface.

# Tech Stack
## Backend
Node.js – Server-side JavaScript runtime
Express.js – REST API framework
MongoDB – NoSQL database
Mongoose – ODM for schema modeling
JWT (JSON Web Tokens) – Authentication
bcrypt – Secure password hashing

## Frontend
React (Vite) – Single Page Application (SPA)
React Router – Client-side routing
Context API – Global cart state management
CSS (custom) – Clean, responsive UI styling

## Testing
Jest – Test runner
Supertest – API integration testing

## Tools & Workflow

Git & GitHub – Version control
TDD (Test-Driven Development) – Red → Green → Refactor
MongoDB Atlas – Cloud database

# Features & Capabilities
## Authentication & Authorization
User registration and login
Secure password hashing with bcrypt
JWT-based authentication
Role-based authorization:
user
admin

## Sweets Management (Backend)
View all sweets (authenticated users)
Add new sweets (admin only)
Purchase sweets (authenticated users)
Prevent purchase when stock is 0
Restock sweets (admin only)
Search sweets by:
Name
Category
Price range

# Cart Functionality (Frontend)
Add sweets to cart using Purchase button
Quantity is managed only in cart
Cart persists using localStorage
View cart summary with:
Item name
Quantity
Price
Subtotal
Checkout clears the cart instantly
Cart icon displays item count
 -Stock is reduced only when clicking Purchase on dashboard
 -Checkout does not reduce stock again (prevents double-decrement bug)

# Admin Inventory Management (Frontend)
Dedicated Inventory Management page
Admin-only route protection
Features:
Add new sweets
Update price
Update quantity
Delete sweets
Clean separation between:
User dashboard
Admin inventory controls

# UI & UX Enhancements
Modern sweet-shop themed UI
Card-based layout for sweets
Hover effects and smooth animations
Responsive grid layout
Elegant Login & Register pages with images
Header with:
Logo
Inventory button (admin only)
Cart icon
Footer fixed cleanly at bottom

# Testing & Quality
Backend fully developed using TDD
Clear Red → Green → Refactor commit history
Integration tests using real MongoDB
Test isolation to avoid flaky tests
Auth, purchase, restock, and validation scenarios covered

# Project Structure
sweet-shop/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── tests/
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── AdminInventory.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── context/
│   │   │   └── CartContext.jsx
│   │   ├── styles/
│   │   └── services/
│   │       └── api.js
│   ├── package.json
│   └── vite.config.js
│
└── README.md

# Setup & Run Instructions
## Prerequisites
Node.js (v18+ recommended)
npm
MongoDB Atlas (or local MongoDB)

## Backend Setup
git clone <your-repo-url>
cd sweet-shop/backend
npm install

## Create .env file:
PORT=3001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

## Run backend:
npm run dev
Backend runs at:
http://localhost:3001

## Frontend Setup
cd sweet-shop/frontend
npm install
npm run dev

Frontend runs at:
http://localhost:5173

# API Endpoints Overview
Authentication
POST /api/auth/register – Register user
POST /api/auth/login – Login & receive JWT

Sweets (Protected)
GET /api/sweets
POST /api/sweets (Admin)
POST /api/sweets/:id/purchase
POST /api/sweets/:id/restock (Admin)
GET /api/sweets/search

# Screenshots
![Login Page](./screenshots/login.png)
![Register Page](./screenshots/register.png)
![Dashboard1 Page](./screenshots/dashboard1.png)
![Dashboard2 Page](./screenshots/dashboard2.png)
![Cart Page](./screenshots/cart.png)
![Inventory Page](./screenshots/inventory.png)
 

# My AI Usage
AI tools were used responsibly as a learning and productivity assistant, not as a replacement for understanding.
# Tools Used
ChatGPT (OpenAI)

# How AI Helped
Backend architecture decisions
TDD test design (Jest + Supertest)
Debugging MongoDB & Jest lifecycle issues
UI/UX refinement guidance
Best practices validation
How AI Was NOT Used
No blind copy-pasting
All logic reviewed and tested manually
Final decisions made independently

# Future Improvements
Order history
Payment gateway integration
Image upload (Cloudinary)
Pagination & sorting
Advanced admin analytics
Deployment (Vercel + Render)