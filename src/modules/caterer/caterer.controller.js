const crypto = require('crypto')
const User = require('../user/user.model')
const { Caterer, CatererMenu, CatererCombo } = require('./caterer.model')

// Register a new Caterer and create a linked caterer user account
exports.createCaterer = async (req, res) => {
  try {
    const { name, email, phone, city, address } = req.body

    const existingCaterer = await Caterer.findOne({ email })
    if (existingCaterer) {
      return res
        .status(400)
        .json({
          success: false,
          error: 'Caterer with this email already exists',
        })
    }

    let user = await User.findOne({ email })
    let generatedPassword
    if (!user) {
      generatedPassword = crypto.randomBytes(5).toString('hex')
      user = await User.create({
        name,
        email,
        password: generatedPassword,
        role: 'caterer',
      })
    }

    const caterer = await Caterer.create({
      name,
      email,
      phone,
      city,
      address,
      user: user._id,
    })

    res.status(201).json({
      success: true,
      data: caterer,
      generatedPassword,
    })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Get all Caterers
exports.getCaterers = async (req, res) => {
  try {
    const caterers = await Caterer.find().select('-__v')
    res.status(200).json({ success: true, data: caterers })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Link a global menu item to a caterer with a price
exports.addItemToCatererMenu = async (req, res) => {
  try {
    const { catererId, menuItemId, price } = req.body

    const existing = await CatererMenu.findOne({
      caterer: catererId,
      menuItem: menuItemId,
    })

    if (existing) {
      existing.price = price
      await existing.save()
      return res.status(200).json({ success: true, data: existing })
    }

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

exports.updateCatererMenuItem = async (req, res) => {
  try {
    const { price, isAvailable } = req.body
    const menuItem = await CatererMenu.findById(req.params.menuItemId)

    if (!menuItem) {
      return res
        .status(404)
        .json({ success: false, error: 'Menu item not found' })
    }

    if (price !== undefined) menuItem.price = price
    if (isAvailable !== undefined) menuItem.isAvailable = isAvailable

    await menuItem.save()
    res.status(200).json({ success: true, data: menuItem })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.deleteCatererMenuItem = async (req, res) => {
  try {
    const menuItem = await CatererMenu.findByIdAndDelete(req.params.menuItemId)
    if (!menuItem) {
      return res
        .status(404)
        .json({ success: false, error: 'Caterer menu item not found' })
    }
    res.status(200).json({ success: true, data: menuItem })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.createCombo = async (req, res) => {
  try {
    const { name, description, price, items } = req.body

    const combo = await CatererCombo.create({
      caterer: req.params.catererId,
      name,
      description,
      price,
      items,
    })

    res.status(201).json({ success: true, data: combo })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.updateCombo = async (req, res) => {
  try {
    const { name, description, price, items, isActive } = req.body
    const combo = await CatererCombo.findById(req.params.comboId)

    if (!combo) {
      return res.status(404).json({ success: false, error: 'Combo not found' })
    }

    if (name !== undefined) combo.name = name
    if (description !== undefined) combo.description = description
    if (price !== undefined) combo.price = price
    if (items !== undefined) combo.items = items
    if (isActive !== undefined) combo.isActive = isActive

    await combo.save()
    res.status(200).json({ success: true, data: combo })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.deleteCombo = async (req, res) => {
  try {
    const combo = await CatererCombo.findByIdAndDelete(req.params.comboId)
    if (!combo) {
      return res.status(404).json({ success: false, error: 'Combo not found' })
    }
    res.status(200).json({ success: true, data: combo })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.getCatererMenu = async (req, res) => {
  try {
    const items = await CatererMenu.find({
      caterer: req.params.catererId,
    }).populate({
      path: 'menuItem',
      populate: { path: 'category', select: 'name' },
    })

    const combos = await CatererCombo.find({
      caterer: req.params.catererId,
    }).populate({
      path: 'items.menuItem',
      populate: { path: 'category', select: 'name' },
    })

    res.status(200).json({ success: true, data: { items, combos } })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
