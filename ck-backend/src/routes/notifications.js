import { Router } from 'express'
import Notification from '../models/Notification.js'
import { protect, wrap } from '../middleware/auth.js'
const r = Router(); r.use(protect)
r.get('/', wrap(async (req, res) => res.json(await Notification.find({ user: req.user._id }).sort('-createdAt').limit(50))))
r.patch('/read-all', wrap(async (req, res) => { await Notification.updateMany({ user: req.user._id, read: false }, { read: true }); res.json({ ok: true }) }))
r.patch('/:id/read', wrap(async (req, res) => {
  const n = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { read: true }, { new: true })
  n ? res.json(n) : res.status(404).json({ message: 'Not found' })
}))
export default r
