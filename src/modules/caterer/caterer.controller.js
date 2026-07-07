const { Caterer, CatererMenu } = require('./caterer.model')

// Register a new Caterer
exports.createCaterer = async (req, res) => {
  try {
    const caterer = await Caterer.create(req.body)
    res.status(201).json({ success: true, data: caterer })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Get all Caterers
exports.getCaterers = async (req, res) => {
  try {
    const caterers = await Caterer.find()
    res.status(200).json({ success: true, data: caterers })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Link a global menu item to a caterer with a price
exports.addItemToCatererMenu = async (req, res) => {
  try {
    const { catererId, menuItemId, price } = req.body

    const catererMenuItem = await CatererMenu.create({
      caterer: catererId,
      menuItem: menuItemId,
      price,
    })

    res.status(201).json({ success: true, data: catererMenuItem })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Get the full menu of a specific caterer
exports.getCatererMenu = async (req, res) => {
  try {
    const menu = await CatererMenu.find({
      caterer: req.params.catererId,
    }).populate('menuItem') // This brings in the name and category from Global Menu
    res.status(200).json({ success: true, data: menu })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
