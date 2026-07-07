const { Category, MenuItem } = require('./menu.model')

// @desc    Create a new category
// @route   POST /api/menu/categories
exports.createCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body
    const category = await Category.create({ name, description, image })
    res.status(201).json({ success: true, data: category })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// @desc    Get all categories
// @route   GET /api/menu/categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
    res.status(200).json({ success: true, data: categories })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// @desc    Create a global menu item
// @route   POST /api/menu/items
exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, category, subCategory, isVeg, baseImage } =
      req.body

    // Check if category exists
    const categoryExists = await Category.findById(category)
    if (!categoryExists) {
      return res
        .status(404)
        .json({ success: false, error: 'Category not found' })
    }

    const menuItem = await MenuItem.create({
      name,
      description,
      category,
      subCategory,
      isVeg,
      baseImage,
    })

    res.status(201).json({ success: true, data: menuItem })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// @desc    Get all items (with optional category filter)
// @route   GET /api/menu/items?category=ID
exports.getMenuItems = async (req, res) => {
  try {
    const { category } = req.query
    let filter = {}
    if (category) filter.category = category

    // .populate('category') fills the category ID with the actual category data
    const items = await MenuItem.find(filter).populate('category', 'name')
    res.status(200).json({ success: true, data: items })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
