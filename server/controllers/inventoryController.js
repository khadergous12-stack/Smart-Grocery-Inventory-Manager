// controllers/inventoryController.js — quantity updates, alerts, shopping list

const GroceryItem = require('../models/GroceryItem');

// @desc   Increase or decrease quantity (stock in / stock out)
// @route  PATCH /api/inventory/:id/quantity
// @body   { change: number }  e.g. +1 or -1
// @access Private
const updateQuantity = async (req, res) => {
  const { change } = req.body;
  const item = await GroceryItem.findById(req.params.id);

  if (!item || item.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Item not found' });
  }

  const newQty = item.quantity + Number(change);
  item.quantity = newQty < 0 ? 0 : newQty; // never go below 0
  const updated = await item.save();
  res.json(updated);
};

// @desc   Items at or below their minimum stock level
// @route  GET /api/inventory/low-stock
// @access Private
const getLowStock = async (req, res) => {
  const items = await GroceryItem.find({ user: req.user._id });
  const lowStock = items.filter((i) => i.quantity <= i.minStock);
  res.json(lowStock);
};

// @desc   Items expired or expiring within N days (default 7)
// @route  GET /api/inventory/expiry?days=7
// @access Private
const getExpiringSoon = async (req, res) => {
  const days = Number(req.query.days) || 7;
  const now = new Date();
  const threshold = new Date();
  threshold.setDate(now.getDate() + days);

  const items = await GroceryItem.find({
    user: req.user._id,
    expiryDate: { $ne: null, $lte: threshold },
  }).sort({ expiryDate: 1 });

  res.json(items);
};

// @desc   Generate a shopping list from low-stock items
// @route  GET /api/inventory/shopping-list
// @access Private
const getShoppingList = async (req, res) => {
  const items = await GroceryItem.find({ user: req.user._id });
  const list = items
    .filter((i) => i.quantity <= i.minStock)
    .map((i) => ({
      _id: i._id,
      name: i.name,
      category: i.category,
      currentQty: i.quantity,
      minStock: i.minStock,
      suggestedQty: Math.max(i.minStock * 2 - i.quantity, 1),
      unit: i.unit,
    }));
  res.json(list);
};

module.exports = {
  updateQuantity,
  getLowStock,
  getExpiringSoon,
  getShoppingList,
};
