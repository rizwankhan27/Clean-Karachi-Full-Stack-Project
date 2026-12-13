import { Router } from 'express'
import Campaign from '../models/Campaign.js'
import { protect, allow, wrap } from '../middleware/auth.js'
import upload from '../middleware/upload.js'
const r = Router(); r.use(protect)
const F = ['title', 'category', 'description', 'area', 'date', 'volunteersNeeded', 'status', 'progress']
const pick = b => Object.fromEntries(F.filter(f => b[f] !== undefined).map(f => [f, b[f]]))
r.get('/', wrap(async (req, res) => {
  const u = req.user, q = u.role === 'organization' ? { owner: u._id } : u.role === 'admin' ? {} : { status: 'Active' }
  res.json(await Campaign.find(q).populate('owner', 'name').sort('-createdAt'))
}))
r.post('/', allow('organization'), wrap(async (req, res) => res.status(201).json(await Campaign.create({ ...pick(req.body), owner: req.user._id }))))
r.patch('/:id', allow('organization'), wrap(async (req, res) => {
  const c = await Campaign.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, pick(req.body), { new: true, runValidators: true })
  c ? res.json(c) : res.status(404).json({ message: 'Campaign not found' })
}))
r.delete('/:id', allow('organization'), wrap(async (req, res) => {
  const c = await Campaign.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
  c ? res.json({ deleted: true }) : res.status(404).json({ message: 'Campaign not found' })
}))
r.post('/:id/evidence', allow('organization'), upload.single('photo'), wrap(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose a photo to upload' })
  const c = await Campaign.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, { $push: { evidence: '/uploads/' + req.file.filename } }, { new: true })
  c ? res.json(c) : res.status(404).json({ message: 'Campaign not found' })
}))
r.patch('/:id/review', allow('admin'), wrap(async (req, res) => {
  const c = await Campaign.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true })
  c ? res.json(c) : res.status(404).json({ message: 'Campaign not found' })
}))
export default r
