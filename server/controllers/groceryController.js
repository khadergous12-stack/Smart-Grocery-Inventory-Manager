// controllers/groceryController.js — CRUD operations for grocery items

const GroceryItem = require('../models/GroceryItem');

// @desc   Get all items for the logged-in user (supports search & category filter)
// @route  GET /api/grocery?search=&category=
// @access Private
const getItems = async (req, res) => {
  const { search, category } = req.query;
  const query = { user: req.user._id };

  if (category && category !== 'All') {
    query.category = category;
  }
  if (search) {
    query.name = { $regex: search, $options: 'i' }; // case-insensitive
  }

  const items = await GroceryItem.find(query).sort({ createdAt: -1 });
  res.json(items);
};

// @desc   Create a new grocery item
// @route  POST /api/grocery
// @access Private
const createItem = async (req, res) => {
  const { name, category, quantity, unit, minStock, expiryDate } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Item name is required' });
  }

  const item = await GroceryItem.create({
    user: req.user._id,
    name,
    category: category || 'General',
    quantity: quantity ?? 0,
    unit: unit || 'pcs',
    minStock: minStock ?? 1,
    expiryDate: expiryDate || null,
  });

  res.status(201).json(item);
};

// @desc   Get a single item by id
// @route  GET /api/grocery/:id
// @access Private
const getItemById = async (req, res) => {
  const item = await GroceryItem.findById(req.params.id);
  if (!item || item.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.json(item);
};

// @desc   Update an item
// @route  PUT /api/grocery/:id
// @access Private
const updateItem = async (req, res) => {
  const item = await GroceryItem.findById(req.params.id);
  if (!item || item.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Item not found' });
  }

  const fields = ['name', 'category', 'quantity', 'unit', 'minStock', 'expiryDate'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) item[f] = req.body[f];
  });

  const updated = await item.save();
  res.json(updated);
};

// @desc   Delete an item
// @route  DELETE /api/grocery/:id
// @access Private
const deleteItem = async (req, res) => {
  const item = await GroceryItem.findById(req.params.id);
  if (!item || item.user.toString() !== req.user._id.toString()) {
    return res.status(404).json({ message: 'Item not found' });
  }
  await item.deleteOne();
  res.json({ message: 'Item removed' });
};

module.exports = {
  getItems,
  createItem,
  getItemById,
  updateItem,
  deleteItem,
};
