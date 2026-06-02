# 🛒 Smart Grocery List & Inventory Manager

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application that helps households, students, hostels, and small shops manage grocery inventory. Add items, track quantities, set minimum stock levels and expiry dates, get **low-stock** and **expiry alerts**, and auto-generate a **shopping list** — all behind secure **JWT authentication**, with a clean dashboard.

> Built as an industry-oriented portfolio / proof-of-work project for Full Stack, MERN, Frontend, Backend, and Inventory/Product roles.

---

## 📌 Problem Statement

People constantly forget what's running low, overbuy duplicates, and let food expire unused. This app gives a single organized view of everything in the pantry, warns you before things run out or expire, and turns that information into a ready-to-use shopping list — reducing waste, stockouts, and overspending.

---

## ✨ Features

- 🔐 **Authentication** — register & login with JWT, hashed passwords (bcrypt)
- 📊 **Dashboard** — total items, total units, low-stock count, expiring-soon count, and a category chart
- ➕ **CRUD** — add, view, edit, and delete grocery items
- 🔼🔽 **Quantity controls** — increase/decrease stock with one click (never goes below 0)
- 🏷️ **Categories, units, search & filter** — find items fast
- ⚠️ **Low-stock alerts** — flagged when quantity ≤ minimum stock level
- ⏰ **Expiry alerts** — flagged when expiring within 7 days (or already expired)
- 🛍️ **Auto shopping list** — generated from low-stock items with suggested re-buy quantities

---

## 🧰 Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React (Vite), React Router, Axios, Recharts |
| Backend     | Node.js, Express.js                 |
| Database    | MongoDB + Mongoose                  |
| Auth        | JSON Web Tokens (JWT), bcryptjs     |
| Styling     | Custom CSS design system            |

### Why this stack (Tech Stack Options)
- **Option A – Easy:** React + Node/Express + MongoDB + JWT. *(Chosen — best for students: one language end-to-end, huge community, fast to demo.)*
- **Option B – Intermediate:** Same + Redux Toolkit + Tailwind + Docker.
- **Option C – Advanced:** Next.js + NestJS + PostgreSQL/Prisma + Redis jobs + microservices.

---

## 🏗️ Architecture

```
                ┌─────────────────────────────┐
                │        React Frontend        │
                │  (Vite + Router + Axios)     │
                │  Login / Dashboard / CRUD    │
                └──────────────┬──────────────┘
                               │  REST (JSON + JWT)
                               ▼
                ┌─────────────────────────────┐
                │      Express REST API        │
                │  /auth /grocery /inventory   │
                │       /dashboard             │
                │  JWT middleware + validation │
                └──────────────┬──────────────┘
                               │  Mongoose ODM
                               ▼
                ┌─────────────────────────────┐
                │           MongoDB            │
                │  users  •  groceryitems      │
                └─────────────────────────────┘
```

**API flow:** Client sends request with `Authorization: Bearer <token>` → JWT middleware verifies & attaches user → controller runs logic → Mongoose reads/writes MongoDB → JSON response.

**Database flow:** Each `GroceryItem` references the `User` that owns it, so every query is scoped to the logged-in user.

---

## 📁 Folder Structure

```
Smart-Grocery-Inventory-Manager/
│
├── client/                  # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/      # Navbar, ItemCard, ItemForm
│   │   ├── pages/           # Login, Register, Dashboard, Inventory, Add/Edit, Alerts, ShoppingList
│   │   ├── services/        # api.js (axios instance + API calls)
│   │   ├── context/         # AuthContext (global auth state)
│   │   ├── App.jsx          # routes + protected routes
│   │   ├── main.jsx         # entry point
│   │   └── index.css        # design system
│   ├── index.html
│   ├── vite.config.js       # dev proxy /api -> :5000
│   └── package.json
│
├── server/                  # Express backend
│   ├── config/              # db.js (MongoDB connection)
│   ├── models/              # User.js, GroceryItem.js
│   ├── routes/              # auth, grocery, inventory, dashboard
│   ├── controllers/         # business logic for each route group
│   ├── middleware/          # auth (JWT) + error handling
│   ├── utils/               # generateToken.js, seed.js
│   ├── server.js            # entry point
│   ├── .env.example         # copy to .env
│   └── package.json
│
├── docs/                    # screenshots & notes
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** — either local (MongoDB Community Server) or a free **MongoDB Atlas** cloud cluster

### 1. Backend
```bash
cd server
npm install
# copy the example env and edit if needed
cp .env.example .env        # Windows: copy .env.example .env
npm run seed                # (optional) load a demo user + sample items
npm run dev                 # starts on http://localhost:5000
```

`.env` values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/grocery_inventory
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
```
> Using Atlas? Replace `MONGO_URI` with your connection string.

### 2. Frontend
```bash
cd client
npm install
npm run dev                 # starts on http://localhost:3000
```

Open **http://localhost:3000**.
Demo login (after `npm run seed`): **demo@example.com / demo123**

---

## ▶️ How to Run (quick reference)

| Action | Command | Folder |
|--------|---------|--------|
| Install backend | `npm install` | `/server` |
| Seed sample data | `npm run seed` | `/server` |
| Run backend | `npm run dev` | `/server` |
| Install frontend | `npm install` | `/client` |
| Run frontend | `npm run dev` | `/client` |

Backend → `http://localhost:5000` Frontend → `http://localhost:3000`

---

## 🔌 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register a user | ❌ |
| POST | `/login` | Login, returns JWT | ❌ |
| GET | `/profile` | Current user | ✅ |

### Grocery (`/api/grocery`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/?search=&category=` | List items (filterable) | ✅ |
| POST | `/` | Create item | ✅ |
| GET | `/:id` | Get one item | ✅ |
| PUT | `/:id` | Update item | ✅ |
| DELETE | `/:id` | Delete item | ✅ |

### Inventory (`/api/inventory`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| PATCH | `/:id/quantity` | Change quantity (`{change}`) | ✅ |
| GET | `/low-stock` | Items at/below min stock | ✅ |
| GET | `/expiry?days=7` | Items expiring soon | ✅ |
| GET | `/shopping-list` | Auto shopping list | ✅ |

### Dashboard (`/api/dashboard`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/summary` | Totals + counts + categories | ✅ |

---

## 🧪 Virtual Simulation (demo walkthrough)

1. Register / login (or seed and use the demo account).
2. Add items: Rice, Milk, Bread, Eggs, Tomatoes — with quantity, unit, category, min-stock, expiry.
3. Use ➖ on **Milk** until it reaches its min level → see the **Low stock** badge.
4. Set an expiry date 2 days away → see the **Expiring** badge.
5. Open **Alerts** to view low-stock and expiry lists.
6. Open **Shopping List** → it's auto-built from low-stock items.
7. Open **Dashboard** → totals, counts, and category chart update live.

---

## 📸 Screenshots to Capture (for GitHub)

Save these into `docs/`: register page, login page, dashboard, add-item page, inventory list, edit-item page, low-stock alerts, expiry alerts, generated shopping list, MongoDB data (Compass/Atlas), an API test (Postman/Thunder Client), and the GitHub repo preview.

---

## 🎓 Learning Outcomes

- Designing and building a complete MERN application end-to-end
- REST API design with Express, controllers, routes, and middleware
- MongoDB schema modeling with Mongoose and ownership scoping
- JWT authentication, password hashing, and protected routes
- React SPA with routing, context, reusable components, and API integration
- Data visualization with charts and practical inventory/alert logic

---

## 🚀 Future Improvements

Barcode scanning, receipt OCR upload, AI-based recommendations, monthly spend analytics, recipe-based planning, WhatsApp/email reminders, and shared multi-user family inventory.

---

## 👤 Author

Built as a full-stack portfolio project. Contributions and forks welcome.

## 📄 License

MIT
