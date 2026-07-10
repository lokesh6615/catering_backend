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

// @desc    Update a category
// @route   PUT /api/menu/categories/:categoryId
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.categoryId)
    if (!category) {
      return res
        .status(404)
        .json({ success: false, error: 'Category not found' })
    }

    const { name, description, image } = req.body
    if (name !== undefined) category.name = name
    if (description !== undefined) category.description = description
    if (image !== undefined) category.image = image

    await category.save()
    res.status(200).json({ success: true, data: category })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// @desc    Delete a category
// @route   DELETE /api/menu/categories/:categoryId
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.categoryId)
    if (!category) {
      return res
        .status(404)
        .json({ success: false, error: 'Category not found' })
    }

    res.status(200).json({ success: true, data: category })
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

// @desc    Update a global menu item
// @route   PUT /api/menu/items/:itemId
exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.itemId)
    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' })
    }

    const { name, description, category, subCategory, isVeg, baseImage } =
      req.body
    if (name !== undefined) item.name = name
    if (description !== undefined) item.description = description
    if (category !== undefined) item.category = category
    if (subCategory !== undefined) item.subCategory = subCategory
    if (isVeg !== undefined) item.isVeg = isVeg
    if (baseImage !== undefined) item.baseImage = baseImage

    await item.save()
    res.status(200).json({ success: true, data: item })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// @desc    Delete a global menu item
// @route   DELETE /api/menu/items/:itemId
exports.deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.itemId)
    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' })
    }

    res.status(200).json({ success: true, data: item })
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

    const items = await MenuItem.find(filter).populate('category', 'name')
    res.status(200).json({ success: true, data: items })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
