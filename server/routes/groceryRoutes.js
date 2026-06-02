// routes/groceryRoutes.js
const express = require('express');
const router = express.Router();
const {
  getItems, createItem, getItemById, updateItem, deleteItem,
} = require('../controllers/groceryController');
const { protect } = require('../middleware/authMiddleware');

// All grocery routes are protected
router.use(protect);

router.route('/').get(getItems).post(createItem);
router.route('/:id').get(getItemById).put(updateItem).delete(deleteItem);

module.exports = router;
