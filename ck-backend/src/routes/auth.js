import { Router } from "express"
import jwt from "jsonwebtoken"
import User from "../models/User.js"
import { protect, wrap } from "../middleware/auth.js"
const r = Router()
const token = u => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
const pub = u => ({ id: u._id, name: u.name, email: u.email, role: u.role, area: u.area, approved: u.approved })
r.post("/register", wrap(async (req, res) => {
  const { name, email, password, role = "citizen", area, phone } = req.body
  if (!["citizen", "authority", "organization"].includes(role)) return res.status(400).json({ message: "Invalid role" })
  const u = await User.create({ name, email, password, role, area, phone, approved: role === "citizen" })
  if (!u.approved) return res.status(201).json({ message: "Account created. It will work after Super Admin approval." })
  res.status(201).json({ token: token(u), user: pub(u) })
}))
r.post("/login", wrap(async (req, res) => {
  const u = await User.findOne({ email: String(req.body.email || "").toLowerCase() }).select("+password")
  if (!u || !(await u.matches(req.body.password || ""))) return res.status(401).json({ message: "Wrong email or password" })
  if (!u.approved) return res.status(403).json({ message: "Your account is waiting for approval" })
  res.json({ token: token(u), user: pub(u) })
}))
r.get("/me", protect, (req, res) => res.json({ user: pub(req.user) }))
export default r
