import { Router } from "express";
import { celebrate } from "celebrate";
import {
  getAllNotes,
  getNoteById,
  createNote,
  deleteNote,
  updateNote
} from "../controllers/notesController.js";
import {
  createNoteSchema,
  updateNoteSchema,
  noteIdSchema
} from "../validations/notesValidation.js";

const router = Router();

// GET all notes
router.get("/notes", getAllNotes);

// GET note by ID
router.get("/notes/:noteId", celebrate({ params: noteIdSchema }), getNoteById);

// POST create new note
router.post("/notes", celebrate({ body: createNoteSchema }), createNote);

// DELETE note
router.delete("/notes/:noteId", celebrate({ params: noteIdSchema }), deleteNote);

// PATCH update note
router.patch("/notes/:noteId", celebrate({ params: noteIdSchema, body: updateNoteSchema }), updateNote);

export default router;