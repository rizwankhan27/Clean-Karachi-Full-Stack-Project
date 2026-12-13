import "dotenv/config"
import mongoose from "mongoose"
import User from "../models/User.js"
await mongoose.connect(process.env.MONGO_URI)
const email = process.env.ADMIN_EMAIL.toLowerCase()
if (await User.findOne({ email })) console.log("Super Admin already exists:", email)
else { await User.create({ name: "Super Admin", email, password: process.env.ADMIN_PASSWORD, role: "admin", approved: true }); console.log("Super Admin created:", email) }
await mongoose.disconnect()
