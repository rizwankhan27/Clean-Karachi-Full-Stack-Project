import { Router } from 'express'
import { protect, allow, wrap } from '../middleware/auth.js'
// Simple own-records CRUD for one role. fields = list of editable field names.
export default function crud(Model, role, fields) {
  const r = Router(); r.use(protect, allow(role))
  const pick = b => Object.fromEntries(fields.filter(f => b[f] !== undefined).map(f => [f, b[f]]))
  r.get('/', wrap(async (req, res) => res.json(await Model.find({ owner: req.user._id }).sort('-createdAt'))))
  r.post('/', wrap(async (req, res) => res.status(201).json(await Model.create({ ...pick(req.body), owner: req.user._id }))))
  r.patch('/:id', wrap(async (req, res) => {
    const d = await Model.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, pick(req.body), { new: true, runValidators: true })
    d ? res.json(d) : res.status(404).json({ message: 'Not found' })
  }))
  r.delete('/:id', wrap(async (req, res) => {
    const d = await Model.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
    d ? res.json({ deleted: true }) : res.status(404).json({ message: 'Not found' })
  }))
  return r
}
