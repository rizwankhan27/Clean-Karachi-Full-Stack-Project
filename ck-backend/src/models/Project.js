import mongoose from 'mongoose'
export default mongoose.model('Project', new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true }, details: String,
  status: { type: String, enum: ['Planning', 'Active', 'Completed'], default: 'Planning' },
}, { timestamps: true }))
