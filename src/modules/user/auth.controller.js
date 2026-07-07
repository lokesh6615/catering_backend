const User = require('./user.model')
const jwt = require('jsonwebtoken')

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body
    const user = await User.create({ name, email, password, role })

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, role: user.role },
    })
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })

    if (user && (await user.comparePassword(password))) {
      res.json({
        success: true,
        token: generateToken(user._id),
        user: { id: user._id, name: user.name, role: user.role },
      })
    } else {
      res
        .status(401)
        .json({ success: false, error: 'Invalid email or password' })
    }
  } catch (error) {
    res.status(400).json({ success: false, error: error.message })
  }
}
