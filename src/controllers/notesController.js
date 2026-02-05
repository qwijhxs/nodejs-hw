import createHttpError from "http-errors";
import { Note } from "../models/note.js";

export async function getAllNotes(req, res, next) {
  try {
    const {
      tag,
      search,
      page = 1,
      perPage = 10
    } = req.query;

    const skip = (page - 1) * perPage;

    const notesQuery = Note.find({ userId: req.user._id });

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

export async function getNoteById(req, res, next) {
  try {
    const note = await Note.findOne({
      _id: req.params.noteId,
      userId: req.user._id
    });
    
    if (!note) {
      throw createHttpError(404, "Note not found");
    }
    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
}

export async function createNote(req, res, next) {
  try {
    const note = await Note.create({
      ...req.body,
      userId: req.user._id
    });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
}

export async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.noteId,
      userId: req.user._id
    });
    
    if (!note) {
      throw createHttpError(404, "Note not found");
    }
    res.status(200).json(note);
  } catch (error) {
    next(error);
  }
}

export async function updateNote(req, res, next) {
  try {
    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.noteId,
        userId: req.user._id
      },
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