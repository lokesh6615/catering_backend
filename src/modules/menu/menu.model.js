const mongoose = require('mongoose')

// Schema for Categories (Breakfast, Lunch, etc.)
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      enum: ['Breakfast', 'Lunch', 'Snacks', 'Dinner'], // Strictly control the top-level
    },
    description: String,
    image: String, // URL for the category icon
  },
  { timestamps: true },
)

// Schema for Individual Items (The Global List)
const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    subCategory: { type: String }, // e.g., "South Indian", "Chinese"
    isVeg: { type: Boolean, default: true },
    baseImage: String, // Standard image for this item
  },
  { timestamps: true },
)

const Category = mongoose.model('Category', categorySchema)
const MenuItem = mongoose.model('MenuItem', menuItemSchema)

module.exports = { Category, MenuItem }
