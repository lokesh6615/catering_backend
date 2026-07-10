const express = require('express')
const router = express.Router()
const {
  createCaterer,
  getCaterers,
  addItemToCatererMenu,
  getCatererMenu,
  updateCatererMenuItem,
  deleteCatererMenuItem,
  createCombo,
  updateCombo,
  deleteCombo,
} = require('./caterer.controller')

router.route('/').post(createCaterer).get(getCaterers)
router.post('/add-item', addItemToCatererMenu)
router.put('/menu-item/:menuItemId', updateCatererMenuItem)
router.delete('/menu-item/:menuItemId', deleteCatererMenuItem)
router.post('/:catererId/combos', createCombo)
router.put('/combos/:comboId', updateCombo)
router.delete('/combos/:comboId', deleteCombo)
router.get('/:catererId/menu', getCatererMenu)

module.exports = router
