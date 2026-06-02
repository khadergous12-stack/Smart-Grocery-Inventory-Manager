// utils/seed.js — populate the database with a sample user and grocery items
// Run with:  npm run seed

require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const GroceryItem = require('../models/GroceryItem');

const run = async () => {
  await connectDB();

  // Clear existing data
  await GroceryItem.deleteMany();
  await User.deleteMany();
  console.log(' Cleared old data');

  // Create a sample user (password will be hashed by the model)
  const user = await User.create({
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'demo123',
  });
  console.log(' Sample user created -> email: demo@example.com  password: demo123');

  // Helper to make a date N days from now
  const inDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d;
  };

  const items = [
    { name: 'Rice',       category: 'Grains',    quantity: 5,  unit: 'kg',  minStock: 2, expiryDate: inDays(120) },
    { name: 'Milk',       category: 'Dairy',     quantity: 1,  unit: 'L',   minStock: 2, expiryDate: inDays(2) },
    { name: 'Bread',      category: 'Bakery',    quantity: 0,  unit: 'pcs', minStock: 1, expiryDate: inDays(3) },
    { name: 'Eggs',       category: 'Dairy',     quantity: 12, unit: 'pcs', minStock: 6, expiryDate: inDays(10) },
    { name: 'Tomatoes',   category: 'Produce',   quantity: 2,  unit: 'kg',  minStock: 1, expiryDate: inDays(5) },
    { name: 'Tea Powder', category: 'Beverages', quantity: 1,  unit: 'pack',minStock: 1, expiryDate: inDays(200) },
    { name: 'Sugar',      category: 'Grains',    quantity: 3,  unit: 'kg',  minStock: 1, expiryDate: inDays(300) },
    { name: 'Biscuits',   category: 'Snacks',    quantity: 1,  unit: 'pack',minStock: 2, expiryDate: inDays(40) },
  ];

  await GroceryItem.insertMany(items.map((i) => ({ ...i, user: user._id })));
  console.log(` Inserted ${items.length} sample grocery items`);

  console.log(' Seeding complete!');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
