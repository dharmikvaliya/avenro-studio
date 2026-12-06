import express from 'express'
import mongoose from 'mongoose'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '16kb' }))

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  message: { type: String, required: true, maxlength: 2000 },
}, { timestamps: true, bufferCommands: false })

const Inquiry = mongoose.model('Inquiry', inquirySchema)

app.get('/api/health', (req, res) => {
  res.json({ inquiriesEnabled: mongoose.connection.readyState === 1 })
})

app.post('/api/inquiries', async (req, res) => {
  const fields = req.body ?? {}
  const clean = (value) => typeof value === 'string' ? value.trim() : ''
  const name = clean(fields.name)
  const email = clean(fields.email)
  const message = clean(fields.message)

  if (clean(fields.website)) return res.status(400).json({ message: 'Unable to submit this inquiry.' })
  if (!name || name.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      message.length < 10 || message.length > 2000) {
    return res.status(400).json({ message: 'Enter a name, a valid email, and a message of 10–2,000 characters.' })
  }

  const unavailable = 'The form is unavailable right now. Please use email or WhatsApp.'
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: unavailable })

  try {
    await Inquiry.create({ name, email, message })
    res.status(201).json({ message: 'Your inquiry was received. Thank you!' })
  } catch (error) {
    console.error('Inquiry write failed:', error.name)
    res.status(503).json({ message: unavailable })
  }
})

app.use('/api', (req, res) => res.status(404).json({ message: 'Endpoint not found.' }))
app.use(express.static(resolve(root, 'dist')))
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)
  const status = error.status >= 400 && error.status < 500 ? error.status : 500
  res.status(status).json({ message: 'Unable to process this request.' })
})

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .catch((error) => console.error('MongoDB connection failed:', error.name))
}

const port = Number(process.env.PORT || 4000)
app.listen(port, () => console.log(`Avenro Studio running at http://localhost:${port}`))
