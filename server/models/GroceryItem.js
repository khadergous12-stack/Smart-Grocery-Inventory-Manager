// models/GroceryItem.js — A single grocery/inventory item owned by a user

const mongoose = require('mongoose');

const groceryItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      default: 'General',
      // e.g. Dairy, Produce, Grains, Snacks, Beverages
      trim: true,
    },
    quantity: { type: Number, required: true, default: 0, min: 0 },
    unit: {
      type: String,
      default: 'pcs', // pcs, kg, g, L, ml, pack
      trim: true,
    },
    minStock: { type: Number, default: 1, min: 0 }, // low-stock threshold
    expiryDate: { type: Date }, // optional
  },
  { timestamps: true }
);

// Virtual: is the item low on stock?
groceryItemSchema.virtual('isLowStock').get(function () {
  return this.quantity <= this.minStock;
});

// Make virtuals show up in JSON responses
groceryItemSchema.set('toJSON', { virtuals: true });
groceryItemSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('GroceryItem', groceryItemSchema);
