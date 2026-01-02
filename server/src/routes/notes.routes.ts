import { Router } from 'express';
import {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
  pinNote,
} from '../controllers/notes.controller';
import {
  validateCreateNote,
  validateUpdateNote,
  validateNoteId,
} from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/notes - Get all notes for user (with pagination and search)
router.get('/', getNotes);

// GET /api/notes/:id - Get a single note
router.get('/:id', validateNoteId, getNote);

// POST /api/notes - Create a new note
router.post('/', validateCreateNote, createNote);

// PUT /api/notes/:id - Update a note
router.put('/:id', validateNoteId, validateUpdateNote, updateNote);

// DELETE /api/notes/:id - Delete a note
router.delete('/:id', validateNoteId, deleteNote);

// PATCH /api/notes/:id/pin - Pin/unpin a note
router.patch('/:id/pin', validateNoteId, pinNote);

export default router;
