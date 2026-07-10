const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    caterer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Caterer',
      required: true,
    },
    items: [
      {
        menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
        name: String,
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }, // Price at the time of order
      },
    ],
    totalAmount: { type: Number, required: true },
    bookingDate: { type: Date, required: true },
    slot: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'delivered', 'cancelled'],
      default: 'pending',
    },
    deliveryAddress: String,
    orderDate: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Order', orderSchema)
