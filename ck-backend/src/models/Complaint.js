import mongoose from "mongoose"
export const STATUSES = ["Submitted", "Under Review", "Assigned", "In Progress", "Resolved", "Citizen Verified", "Reopened"]
export const CATEGORIES = ["Garbage Management", "Waterlogging & Drainage"]
const schema = new mongoose.Schema({
  ref: { type: String, unique: true },
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, enum: CATEGORIES, required: true },
  title: { type: String, required: true, trim: true },
  area: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  photo: String,
  evidence: [String],
  status: { type: String, enum: STATUSES, default: "Submitted" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  history: [{ status: String, note: String, by: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, at: { type: Date, default: Date.now } }],
}, { timestamps: true })
export default mongoose.model("Complaint", schema)
