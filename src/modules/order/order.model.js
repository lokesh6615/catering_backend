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
        combo: { type: mongoose.Schema.Types.ObjectId, ref: 'CatererCombo' },
        name: String,
        quantity: { type: Number, required: true },
        basePrice: { type: Number, required: true },
        price: { type: Number, required: true }, // Final price at the time of order (markup applied)
      },
    ],
    totalAmount: { type: Number, required: true },
    bookingDate: { type: Date, required: true },
    slot: {
      type: String,
      required: true,
    },
    members: {
      type: Number,
      default: 1,
      min: 1,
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
