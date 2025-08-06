import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import Registration from './models/Registration.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://your-frontend-url.netlify.app' 
    : 'http://localhost:3000'
}))
app.use(express.json())

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB')
}).catch((err) => {
  console.error('MongoDB connection error:', err)
})

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone, role, message } = req.body
    if (!name || !email || !phone || !role || !message) {
      return res.status(400).json({ error: 'All fields are required' })
    }
    const registration = new Registration({
      name,
      email,
      phone,
      role,
      message,
      createdAt: new Date()
    })
    await registration.save()
    res.status(201).json({ message: 'Registration successful' })
  } catch (error) {
    console.error('Error saving registration:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find()
    res.json(registrations)
  } catch (error) {
    console.error('Error fetching registrations:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.delete('/api/registrations/:id', async (req, res) => {
  try {
    const { id } = req.params
    await Registration.findByIdAndDelete(id)
    res.json({ message: 'Registration deleted' })
  } catch (error) {
    console.error('Error deleting registration:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})