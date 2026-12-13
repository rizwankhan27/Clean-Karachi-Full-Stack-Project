import mongoose from 'mongoose'
import { CATEGORIES } from './Complaint.js'
export default mongoose.model('Campaign', new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, enum: CATEGORIES, required: true },
  description: String, area: String, date: Date,
  volunteersNeeded: { type: Number, default: 10, min: 1 },
  status: { type: String, enum: ['Planned', 'Active', 'Completed'], default: 'Planned' },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  evidence: [String],
}, { timestamps: true }))
