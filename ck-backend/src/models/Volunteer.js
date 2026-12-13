import mongoose from 'mongoose'
export default mongoose.model('Volunteer', new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true }, phone: String,
  campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
}, { timestamps: true }))
