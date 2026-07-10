const ProfitSetting = require('./settings.model')

exports.getProfitSetting = async (req, res) => {
  try {
    let setting = await ProfitSetting.findOne()
    if (!setting) {
      setting = await ProfitSetting.create({ percentage: 0 })
    }
    res.status(200).json({ success: true, data: setting })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.updateProfitSetting = async (req, res) => {
  try {
    const { percentage } = req.body
    if (percentage === undefined) {
      return res
        .status(400)
        .json({ success: false, error: 'percentage is required' })
    }
    let setting = await ProfitSetting.findOne()
    if (!setting) {
      setting = await ProfitSetting.create({ percentage })
    } else {
      setting.percentage = percentage
      await setting.save()
    }
    res.status(200).json({ success: true, data: setting })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
