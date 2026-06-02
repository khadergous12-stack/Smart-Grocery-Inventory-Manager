// server.js — Main entry point for the backend
// Boots Express, connects MongoDB, and mounts all API routes.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const groceryRoutes = require('./routes/groceryRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

// Error handling middleware
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// --- Global middleware ---
app.use(cors());            // allow the React frontend to call the API
app.use(express.json());    // parse JSON request bodies

// Connect to MongoDB
connectDB();

// --- Health check route ---
app.get('/', (req, res) => {
  res.json({ message: 'Smart Grocery & Inventory API is running ' });
});

// --- API routes ---
app.use('/api/auth', authRoutes);
app.use('/api/grocery', groceryRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/dashboard', dashboardRoutes);

// --- Error handlers (must be last) ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));
