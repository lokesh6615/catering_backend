const Order = require('./order.model')

exports.createOrder = async (req, res) => {
  try {
    const { caterer, items, totalAmount, deliveryAddress } = req.body

    const order = await Order.create({
      customer: req.user.id, // From the 'protect' middleware
      caterer,
      items,
      totalAmount,
      deliveryAddress,
    })

    res.status(201).json({ success: true, data: order })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Get orders for the logged-in customer
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate('caterer', 'name')
      .sort('-createdAt')
    res.json({ success: true, data: orders })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
