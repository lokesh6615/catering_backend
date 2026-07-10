const mongoose = require('mongoose')

const profitSettingSchema = new mongoose.Schema(
  {
    percentage: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('ProfitSetting', profitSettingSchema)
