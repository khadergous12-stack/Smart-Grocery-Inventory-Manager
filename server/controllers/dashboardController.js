// controllers/dashboardController.js — summary numbers for the dashboard

const GroceryItem = require('../models/GroceryItem');

// @desc   Dashboard summary: totals, low-stock count, expiring count, by-category
// @route  GET /api/dashboard/summary
// @access Private
const getSummary = async (req, res) => {
  const items = await GroceryItem.find({ user: req.user._id });

  const now = new Date();
  const sevenDays = new Date();
  sevenDays.setDate(now.getDate() + 7);

  const totalItems = items.length;
  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);
  const lowStockCount = items.filter((i) => i.quantity <= i.minStock).length;
  const expiringSoonCount = items.filter(
    (i) => i.expiryDate && new Date(i.expiryDate) <= sevenDays
  ).length;

  // Count items per category (for an optional chart)
  const byCategory = {};
  items.forEach((i) => {
    byCategory[i.category] = (byCategory[i.category] || 0) + 1;
  });
  const categoryData = Object.keys(byCategory).map((k) => ({
    category: k,
    count: byCategory[k],
  }));

  res.json({
    totalItems,
    totalUnits,
    lowStockCount,
    expiringSoonCount,
    categoryData,
  });
};

module.exports = { getSummary };
