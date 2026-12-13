import multer from "multer"
import path from "path"
export default multer({
  storage: multer.diskStorage({ destination: "uploads", filename: (_r, f, cb) => cb(null, Date.now() + "-" + Math.round(Math.random() * 1e6) + path.extname(f.originalname).toLowerCase()) }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_r, f, cb) => f.mimetype.startsWith("image/") ? cb(null, true) : cb(Object.assign(new Error("Only image files are allowed"), { status: 400 })),
})
