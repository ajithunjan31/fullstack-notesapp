import express from "express"
import { createNote, deleteNote, getAllNotes, updateNote } from "../controllers/noteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router()

router.get("/", protect, getAllNotes);

router.post("/create", protect, createNote);

router.put("/update/:id", protect, updateNote)

router.delete("/delete/:id", protect, deleteNote)

export default router