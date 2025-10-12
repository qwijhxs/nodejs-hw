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
import authenticate from "../middlewares/authenticate.js";

const router = Router();

router.use(authenticate);

// GET all notes
router.get("/", celebrate({ query: getAllNotesSchema }), getAllNotes);

// GET note by ID
router.get("/:noteId", celebrate({ params: noteIdSchema }), getNoteById);

// POST create new note
router.post("/", celebrate({ body: createNoteSchema }), createNote);

// DELETE note
router.delete("/:noteId", celebrate({ params: noteIdSchema }), deleteNote);

// PATCH update note
router.patch("/:noteId", celebrate({ params: noteIdSchema, body: updateNoteSchema }), updateNote);

export default router;