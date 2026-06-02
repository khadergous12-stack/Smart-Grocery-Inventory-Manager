// routes/inventoryRoutes.js
const express = require('express');
const router = express.Router();
const {
  updateQuantity, getLowStock, getExpiringSoon, getShoppingList,
} = require('../controllers/inventoryController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.patch('/:id/quantity', updateQuantity);
router.get('/low-stock', getLowStock);
router.get('/expiry', getExpiringSoon);
router.get('/shopping-list', getShoppingList);

module.exports = router;
