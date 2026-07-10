const Order = require('./order.model')

exports.createOrder = async (req, res) => {
  try {
    const {
      caterer,
      items,
      totalAmount,
      deliveryAddress,
      slot,
      bookingDate,
      members,
    } = req.body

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

    const memberCount = Number(members) > 0 ? Number(members) : 1

    const orderItems = (items || []).map((item) => ({
      menuItem: item.menuItem,
      combo: item.combo,
      name: item.name,
      quantity: item.quantity,
      basePrice: item.basePrice || item.price,
      price: item.price,
    }))

    const computedTotal = orderItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    )

    const order = await Order.create({
      customer: req.user.id, // From the 'protect' middleware
      caterer,
      items: orderItems,
      totalAmount: computedTotal * memberCount,
      deliveryAddress,
      slot,
      bookingDate,
      members: memberCount,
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

// Get orders assigned to the logged-in caterer
exports.getCatererOrders = async (req, res) => {
  try {
    if (req.user.role !== 'caterer') {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const { Caterer } = require('../caterer/caterer.model')
    const caterer = await Caterer.findOne({ user: req.user.id })
    if (!caterer) {
      return res
        .status(404)
        .json({ success: false, error: 'Caterer profile not found' })
    }

    const orders = await Order.find({ caterer: caterer._id })
      .populate('customer', 'name email')
      .populate('caterer', 'name')
      .sort('-createdAt')

    res.json({ success: true, data: orders })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

// Cancel a pending order by the customer
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId)

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' })
    }

    if (order.customer.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        error: 'Only pending orders can be cancelled',
      })
    }

    order.status = 'cancelled'
    await order.save()

    res.status(200).json({ success: true, data: order })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
