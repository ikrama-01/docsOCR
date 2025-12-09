import express from "express";
import multer from "multer";
import { uploadDocument } from "../controllers/uploadController.js";

const router = express.Router();

// use memory storage → file.buffer contains image
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", upload.single("file"), uploadDocument);

export default router;
