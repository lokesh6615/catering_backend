const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const connectDB = require('./src/config/db')
const menuRoutes = require('./src/modules/menu/menu.routes')
const catererRoutes = require('./src/modules/caterer/caterer.routes')
const userRoutes = require('./src/modules/user/user.routes')
const orderRoutes = require('./src/modules/order/order.routes')
const settingsRoutes = require('./src/modules/settings/settings.routes')
//env config
dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Catering API is running...')
})

app.use('/api/menu', menuRoutes)
app.use('/api/caterers', catererRoutes)
app.use('/api/users', userRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/settings', settingsRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
