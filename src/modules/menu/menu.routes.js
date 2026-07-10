const express = require('express')
const router = express.Router()
const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
  createMenuItem,
  getMenuItems,
  updateMenuItem,
  deleteMenuItem,
} = require('./menu.controller')

// Category Routes
router.route('/categories').post(createCategory).get(getCategories)
router
  .route('/categories/:categoryId')
  .put(updateCategory)
  .delete(deleteCategory)

// Item Routes
router.route('/items').post(createMenuItem).get(getMenuItems)
router.route('/items/:itemId').put(updateMenuItem).delete(deleteMenuItem)

module.exports = router
