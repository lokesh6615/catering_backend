const express = require('express')
const router = express.Router()
const {
  getProfitSetting,
  updateProfitSetting,
} = require('./settings.controller')

router.get('/profit', getProfitSetting)
router.put('/profit', updateProfitSetting)

module.exports = router
