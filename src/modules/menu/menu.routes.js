const express = require('express')
const router = express.Router()
const {
  createCategory,
  getCategories,
  createMenuItem,
  getMenuItems,
} = require('./menu.controller')

// Category Routes
router.route('/categories').post(createCategory).get(getCategories)

// Item Routes
router.route('/items').post(createMenuItem).get(getMenuItems)

module.exports = router
