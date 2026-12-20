import express from 'express'
import { createNote, getAllNotes, getNoteById, updateNote, deleteNote } from "../controllers/userController.js"

const router = express()

router.get("/", getAllNotes)
router.get("/:id", getNoteById)
router.post("/", createNote)
router.put("/:id", updateNote)
router.delete("/:id", deleteNote)

export default router;
