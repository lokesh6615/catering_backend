const express = require('express')
const router = express.Router()
const {
  createCaterer,
  getCaterers,
  addItemToCatererMenu,
  getCatererMenu,
} = require('./caterer.controller')

router.route('/').post(createCaterer).get(getCaterers)

router.post('/add-item', addItemToCatererMenu)
router.get('/:catererId/menu', getCatererMenu)

module.exports = router
