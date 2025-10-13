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
  noteIdSchema,
  getAllNotesSchema
} from "../validations/notesValidation.js";

const router = Router();

// GET all notes
router.get("/notes", celebrate(getAllNotesSchema), getAllNotes);

// GET note by ID
router.get("/notes/:noteId", celebrate(noteIdSchema), getNoteById);

// POST create new note
router.post("/notes", celebrate(createNoteSchema), createNote);

// DELETE note
router.delete("/notes/:noteId", celebrate(noteIdSchema), deleteNote);

// PATCH update note
router.patch("/notes/:noteId", celebrate(updateNoteSchema), updateNote);

export default router;