import { Router } from 'express'
import Complaint from '../models/Complaint.js'
import Campaign from '../models/Campaign.js'
import Volunteer from '../models/Volunteer.js'
import { protect, wrap } from '../middleware/auth.js'
const r = Router(); r.use(protect)
const group = (match, key) => Complaint.aggregate([{ $match: match }, { $group: { _id: key, n: { $sum: 1 } } }, { $sort: { n: -1 } }])
r.get('/', wrap(async (req, res) => {
  const u = req.user
  if (u.role === 'organization') {
    const [campaigns, volunteers] = await Promise.all([
      Campaign.aggregate([{ $match: { owner: u._id } }, { $group: { _id: '$status', n: { $sum: 1 }, avgProgress: { $avg: '$progress' } } }]),
      Volunteer.countDocuments({ owner: u._id })])
    return res.json({ campaigns, volunteers })
  }
  const m = u.role === 'citizen' ? { citizen: u._id } : u.role === 'authority' ? { assignedTo: u._id } : {}
  const [total, byStatus, byCategory, byArea, monthly] = await Promise.all([
    Complaint.countDocuments(m), group(m, '$status'), group(m, '$category'), group(m, '$area'),
    Complaint.aggregate([{ $match: m }, { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, n: { $sum: 1 } } }, { $sort: { _id: 1 } }])])
  res.json({ total, byStatus, byCategory, byArea: byArea.slice(0, 10), monthly })
}))
export default r
