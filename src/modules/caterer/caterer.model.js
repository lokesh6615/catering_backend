const mongoose = require('mongoose')

// The Profile of the Service Provider
const catererSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    address: String,
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true },
)

// The specific menu of a caterer
// (Links Global Item + Caterer + Price)
const catererMenuSchema = new mongoose.Schema(
  {
    caterer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Caterer',
      required: true,
    },
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
      required: true,
    },
    price: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true },
)

const catererComboSchema = new mongoose.Schema(
  {
    caterer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Caterer',
      required: true,
    },
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    items: [
      {
        menuItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'MenuItem',
          required: true,
        },
        quantity: { type: Number, default: 1 },
      },
    ],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

const Caterer = mongoose.model('Caterer', catererSchema)
const CatererMenu = mongoose.model('CatererMenu', catererMenuSchema)
const CatererCombo = mongoose.model('CatererCombo', catererComboSchema)

module.exports = { Caterer, CatererMenu, CatererCombo }
