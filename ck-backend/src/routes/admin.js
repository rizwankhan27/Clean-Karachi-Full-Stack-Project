import { Router } from "express"
import User from "../models/User.js"
import Complaint from "../models/Complaint.js"
import { protect, allow, wrap } from "../middleware/auth.js"
const r = Router(); r.use(protect, allow("admin"))
r.get("/users", wrap(async (req, res) => {
  const q = {}; if (req.query.role) q.role = req.query.role; if (req.query.approved) q.approved = req.query.approved === "true"
  res.json(await User.find(q).sort("-createdAt"))
}))
r.patch("/users/:id/approve", wrap(async (req, res) => {
  const u = await User.findByIdAndUpdate(req.params.id, { approved: req.body.approved !== false }, { new: true })
  if (!u) return res.status(404).json({ message: "User not found" }); res.json(u)
}))
r.get("/authorities", wrap(async (_q, res) => res.json(await User.find({ role: "authority", approved: true }).select("name area"))))
r.get("/stats", wrap(async (_q, res) => {
  const [citizens, authorities, organizations, complaints, byStatus] = await Promise.all([
    User.countDocuments({ role: "citizen" }), User.countDocuments({ role: "authority" }), User.countDocuments({ role: "organization" }),
    Complaint.countDocuments(), Complaint.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }])])
  res.json({ citizens, authorities, organizations, complaints, byStatus })
}))
export default r
