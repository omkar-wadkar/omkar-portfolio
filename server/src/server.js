import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import contactRoutes from './routes/contactRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

connectDB()

app.use(cors({ origin: process.env.CLIENT_URL || '*' }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/contact', contactRoutes)
app.use('/api/book-call', bookingRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
