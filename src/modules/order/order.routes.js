const express = require('express')
const router = express.Router()
const { createOrder, getMyOrders } = require('./order.controller')
const { protect } = require('../user/auth.middleware')

router.use(protect) // All order routes require login

router.post('/', createOrder)
router.get('/my-orders', getMyOrders)

module.exports = router
