const mongoose = require('mongoose')

// The Profile of the Service Provider
const catererSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    address: String,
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

const Caterer = mongoose.model('Caterer', catererSchema)
const CatererMenu = mongoose.model('CatererMenu', catererMenuSchema)

module.exports = { Caterer, CatererMenu }
