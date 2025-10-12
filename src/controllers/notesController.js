import createHttpError from "http-errors";
import { Note } from "../models/note.js";

// GET all notes
export async function getAllNotes(req, res, next) {
  try {
    const {
      tag,
      search,
      page = 1,
      perPage = 10
    } = req.query;

    const skip = (page - 1) * perPage;

    const notesQuery = Note.find();

    if (search) {
      notesQuery.where({
        $text: { $search: search }
      });
    }

    if (tag) {
      notesQuery.where("tag").equals(tag);
    }

    const [totalNotes, notes] = await Promise.all([
      notesQuery.clone().countDocuments(),
      notesQuery.skip(skip).limit(perPage)
    ]);

    const totalPages = Math.ceil(totalNotes / perPage);

    res.status(200).json({
      page: parseInt(page),
      perPage: parseInt(perPage),
      totalNotes,
      totalPages,
      notes
    });
  } catch (error) {
    next(error);
  }
}

// GET note by ID
export async function getNoteById(req, res, next) {
  try {
    const note = await Note.findById(req.params.noteId);
    if (!note) {
      throw createHttpError(404, "Note not found");
    }
    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
}

// POST create new note
export async function createNote(req, res, next) {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
}

// DELETE note
export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findByIdAndDelete(req.params.noteId);
    if (!note) {
      throw createHttpError(404, "Note not found");
    }
    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
}

// PATCH update note
export async function updateNote(req, res, next) {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.noteId,
      req.body,
      { new: true, runValidators: true }
    );
    if (!note) {
      throw createHttpError(404, "Note not found");
    }
    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
}