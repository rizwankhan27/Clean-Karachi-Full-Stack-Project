import jwt from "jsonwebtoken"
import User from "../models/User.js"
export const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
export const protect = wrap(async (req, res, next) => {
  const t = (req.headers.authorization || "").replace("Bearer ", "")
  if (!t) return res.status(401).json({ message: "Please sign in" })
  try { const { id } = jwt.verify(t, process.env.JWT_SECRET); req.user = await User.findById(id) } catch { return res.status(401).json({ message: "Session expired. Sign in again" }) }
  if (!req.user || !req.user.approved) return res.status(403).json({ message: "Account not active" })
  next()
})
export const allow = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: "You do not have access to this" })
