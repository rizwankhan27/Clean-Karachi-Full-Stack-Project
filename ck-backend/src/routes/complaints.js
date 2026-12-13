import { Router } from "express"
import Complaint from "../models/Complaint.js"
import { protect, allow, wrap } from "../middleware/auth.js"
import { notify } from '../utils/notify.js'
import upload from "../middleware/upload.js"
const r = Router(); r.use(protect)
const push = (c, status, note, by) => { c.status = status; c.history.push({ status, note, by }) }
const scope = u => u.role === "citizen" ? { citizen: u._id } : u.role === "authority" ? { assignedTo: u._id } : u.role === "admin" ? {} : { _id: null }
r.post("/", allow("citizen"), upload.single("photo"), wrap(async (req, res) => {
  const { category, title, area, description } = req.body
  const c = new Complaint({ ref: "CK-" + Date.now().toString(36).toUpperCase(), citizen: req.user._id, category, title, area, description, photo: req.file && "/uploads/" + req.file.filename })
  push(c, "Submitted", "Complaint submitted", req.user._id); await c.save()
  res.status(201).json(c)
}))
r.get("/", wrap(async (req, res) => {
  const q = scope(req.user); if (req.query.status) q.status = req.query.status
  res.json(await Complaint.find(q).populate("citizen", "name area").populate("assignedTo", "name").sort("-createdAt"))
}))
r.get("/:id", wrap(async (req, res) => {
  const c = await Complaint.findOne({ _id: req.params.id, ...scope(req.user) }).populate("citizen", "name area").populate("assignedTo", "name").populate("history.by", "name role")
  if (!c) return res.status(404).json({ message: "Complaint not found" }); res.json(c)
}))
r.patch("/:id/assign", allow("admin"), wrap(async (req, res) => {
  const c = await Complaint.findById(req.params.id); if (!c) return res.status(404).json({ message: "Complaint not found" })
  c.assignedTo = req.body.authorityId; push(c, "Assigned", req.body.note || "Assigned to authority", req.user._id); await c.save()
  await notify(c.assignedTo, `New complaint assigned: ${c.ref}`); await notify(c.citizen, `Your complaint ${c.ref} was assigned to an authority`)
  res.json(c)
}))
r.patch("/:id/status", wrap(async (req, res) => {
  const { status, note } = req.body, u = req.user
  const rules = { admin: ["Under Review"], authority: ["In Progress", "Resolved"], citizen: ["Citizen Verified", "Reopened"] }
  if (!rules[u.role]?.includes(status)) return res.status(403).json({ message: `${u.role} cannot set status "${status}"` })
  const c = await Complaint.findOne({ _id: req.params.id, ...scope(u) }); if (!c) return res.status(404).json({ message: "Complaint not found" })
  if (u.role === "citizen" && c.status !== "Resolved") return res.status(400).json({ message: "Only resolved complaints can be verified or reopened" })
  push(c, status, note || "", u._id); await c.save()
  if (u.role === "citizen") await notify(c.assignedTo, `Citizen set ${c.ref} to ${status}`); else await notify(c.citizen, `Your complaint ${c.ref} is now ${status}`)
  res.json(c)
}))
r.post("/:id/evidence", allow("authority"), upload.single("photo"), wrap(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Choose a photo to upload" })
  const c = await Complaint.findOne({ _id: req.params.id, assignedTo: req.user._id }); if (!c) return res.status(404).json({ message: "Complaint not found" })
  c.evidence.push("/uploads/" + req.file.filename); c.history.push({ status: c.status, note: "Action evidence uploaded", by: req.user._id }); await c.save(); res.json(c)
}))
export default r
