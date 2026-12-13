import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import path from 'path'
import authRoutes from './routes/auth.js'
import complaintRoutes from './routes/complaints.js'
import adminRoutes from './routes/admin.js'
import campaignRoutes from './routes/campaigns.js'
import notificationRoutes from './routes/notifications.js'
import analyticsRoutes from './routes/analytics.js'
import crud from './routes/crud.js'
import Team from './models/Team.js'
import Volunteer from './models/Volunteer.js'
import Project from './models/Project.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use('/uploads', express.static(path.resolve('uploads')))
app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/complaints', complaintRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/campaigns', campaignRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/analytics', analyticsRoutes)
app.use('/api/teams', crud(Team, 'authority', ['name', 'details', 'members']))
app.use('/api/volunteers', crud(Volunteer, 'organization', ['name', 'phone', 'campaign']))
app.use('/api/projects', crud(Project, 'organization', ['title', 'details', 'status']))
app.use((req, res) => res.status(404).json({ message: 'Route not found' }))
app.use((err, _req, res, _next) => {
  console.error(err)
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message })
  if (err.code === 11000) return res.status(409).json({ message: 'Email already registered' })
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

const port = process.env.PORT || 5000
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`API running on http://localhost:${port}`)))
  .catch(e => { console.error('MongoDB connection failed:', e.message); process.exit(1) })
