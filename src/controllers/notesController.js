import createHttpError from "http-errors";
import { Note } from "../models/note.js";

// GET all notes
export async function getAllNotes(req, res) {
  res.status(200).json(await Note.find());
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
  } catch {
    next(createHttpError(404, "Note not found"));
  }
}

// POST create new note
export async function createNote(req, res) {
  res.status(201).json(await Note.create(req.body));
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
  } catch {
    next(createHttpError(404, "Note not found"));
  }
}

// PATCH update note
export async function updateNote(req, res, next) {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.noteId },
      req.body,
      { new: true }
    );
    if (!note) {
      next(createHttpError(404, "Note not found"));
      return;
    }
    res.status(200).json(note);
  } catch {
    next(createHttpError(404, "Note not found"));
  }
}