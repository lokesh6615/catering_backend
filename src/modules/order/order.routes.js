const express = require('express')
const router = express.Router()
const {
  createOrder,
  getMyOrders,
  getAvailableSlots,
} = require('./order.controller')
const { protect } = require('../user/auth.middleware')

router.use(protect) // All order routes require login

router.get('/slots', getAvailableSlots)
router.post('/', createOrder)
router.get('/my-orders', getMyOrders)

module.exports = router
