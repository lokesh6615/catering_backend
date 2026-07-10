const Order = require('./order.model')

exports.createOrder = async (req, res) => {
  try {
    const { caterer, items, totalAmount, deliveryAddress, slot, bookingDate } =
      req.body

    if (!slot) {
      return res
        .status(400)
        .json({ success: false, error: 'Slot selection is required' })
    }

    if (!bookingDate) {
      return res
        .status(400)
        .json({ success: false, error: 'Booking date is required' })
    }

    const order = await Order.create({
      customer: req.user.id, // From the 'protect' middleware
      caterer,
      items,
      totalAmount,
      deliveryAddress,
      slot,
      bookingDate,
    })

    res.status(201).json({ success: true, data: order })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Returns available delivery slots for orders
exports.getAvailableSlots = async (req, res) => {
  const slots = [
    'Morning (9am - 12pm)',
    'Afternoon (12pm - 3pm)',
    'Evening (5pm - 8pm)',
  ]
  res.json({ success: true, data: slots })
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
