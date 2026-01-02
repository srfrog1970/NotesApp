import { Response } from 'express';
import { AppDataSource } from '../config/database';
import { Note } from '../models/Note.entity';
import { AuthRequest } from '../middleware/auth';
import { ILike } from 'typeorm';

const noteRepository = AppDataSource.getRepository(Note);

export const getNotes = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    // Parse query parameters
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);
    const search = req.query.search as string;

    const skip = (page - 1) * limit;

    // Build query
    const where: any = { user_id: userId };

    // Add search conditions if search query provided
    if (search) {
      where[Symbol.for('orWhere')] = [
        { user_id: userId, title: ILike(`%${search}%`) },
        { user_id: userId, content: ILike(`%${search}%`) },
      ];
    }

    // Get notes with pagination
    const [notes, total] = await noteRepository.findAndCount({
      where: search
        ? [
            { user_id: userId, title: ILike(`%${search}%`) },
            { user_id: userId, content: ILike(`%${search}%`) },
          ]
        : { user_id: userId },
      order: {
        pinned: 'DESC',
        updated_at: 'DESC',
      },
      skip,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      notes,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Get notes error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to get notes',
    });
  }
};

export const getNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    const noteId = req.params.id;

    // Find note by ID and user_id
    const note = await noteRepository.findOne({
      where: {
        id: noteId,
        user_id: userId,
      },
    });

    if (!note) {
      res.status(404).json({
        error: 'NotFoundError',
        message: 'Note not found',
      });
      return;
    }

    res.status(200).json({ note });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Get note error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to get note',
    });
  }
};

export const createNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    const { title, content } = req.body;

    // Create new note
    const note = noteRepository.create({
      user_id: userId,
      title: title || null,
      content,
    });

    await noteRepository.save(note);

    res.status(201).json({ note });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Create note error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to create note',
    });
  }
};

export const updateNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    const noteId = req.params.id;
    const { title, content, pinned } = req.body;

    // Find note by ID and user_id
    const note = await noteRepository.findOne({
      where: {
        id: noteId,
        user_id: userId,
      },
    });

    if (!note) {
      res.status(404).json({
        error: 'NotFoundError',
        message: 'Note not found',
      });
      return;
    }

    // Update fields if provided
    if (title !== undefined) {
      note.title = title;
    }
    if (content !== undefined) {
      note.content = content;
    }
    if (pinned !== undefined) {
      note.pinned = pinned;
    }

    await noteRepository.save(note);

    res.status(200).json({ note });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Update note error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to update note',
    });
  }
};

export const deleteNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    const noteId = req.params.id;

    // Find note by ID and user_id
    const note = await noteRepository.findOne({
      where: {
        id: noteId,
        user_id: userId,
      },
    });

    if (!note) {
      res.status(404).json({
        error: 'NotFoundError',
        message: 'Note not found',
      });
      return;
    }

    await noteRepository.remove(note);

    res.status(204).send();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Delete note error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to delete note',
    });
  }
};

export const pinNote = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'User ID not found in request',
      });
      return;
    }

    const noteId = req.params.id;
    const { pinned } = req.body;

    if (typeof pinned !== 'boolean') {
      res.status(400).json({
        error: 'ValidationError',
        message: 'Pinned must be a boolean',
      });
      return;
    }

    // Find note by ID and user_id
    const note = await noteRepository.findOne({
      where: {
        id: noteId,
        user_id: userId,
      },
    });

    if (!note) {
      res.status(404).json({
        error: 'NotFoundError',
        message: 'Note not found',
      });
      return;
    }

    note.pinned = pinned;
    await noteRepository.save(note);

    res.status(200).json({ note });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Pin note error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to pin note',
    });
  }
};
