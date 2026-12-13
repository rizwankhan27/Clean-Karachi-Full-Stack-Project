import mongoose from 'mongoose'
export default mongoose.model('Team', new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true }, details: String, members: { type: Number, default: 1, min: 1 },
}, { timestamps: true }))
