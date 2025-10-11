// src/controllers/notesController.js
import createHttpError from "http-errors";
import { Note } from "../models/note.js";

// GET all notes with pagination and filtering
export async function getAllNotes(req, res) {
  try {
    const { tag, search, page = 1, perPage = 10 } = req.query;
    const skip = (page - 1) * perPage;

    const notesQuery = Note.find();

    // Apply search filter
    if (search) {
      notesQuery.where({
        $text: { $search: search }
      });
    }

    // Apply tag filter
    if (tag) {
      notesQuery.where("tag").equals(tag);
    }

    const [totalNotes, notes] = await Promise.all([
      notesQuery.clone().countDocuments(),
      notesQuery.skip(skip).limit(perPage)
    ]);

    const totalPages = Math.ceil(totalNotes / perPage);

    res.status(200).json({
      page: Number(page),
      perPage: Number(perPage),
      totalNotes,
      totalPages,
      notes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// GET note by ID
export async function getNoteById(req, res, next) {
  try {
    const note = await Note.findById(req.params.noteId);
    
    if (!note) {
      next(createHttpError(404, "Note not found"));
      return;
    }
    
    res.status(200).json(note);
  } catch (error) {
    next(createHttpError(404, "Note not found"));
  }
}

// POST create new note
export async function createNote(req, res) {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// DELETE note
export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.noteId });
    
    if (!note) {
      next(createHttpError(404, "Note not found"));
      return;
    }
    
    res.status(200).json(note);
  } catch (error) {
    next(createHttpError(404, "Note not found"));
  }
}

// PATCH update note
export async function updateNote(req, res, next) {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.noteId },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!note) {
      next(createHttpError(404, "Note not found"));
      return;
    }
    
    res.status(200).json(note);
  } catch (error) {
    next(createHttpError(404, "Note not found"));
  }
}