import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';

export const validateRegister = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email address')
    .normalizeEmail(),
  body('password')
    .trim()
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/[a-zA-Z]/)
    .withMessage('Password must contain at least one letter')
    .matches(/[0-9]/)
    .withMessage('Password must contain at least one number'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid input data',
        details: errors.array(),
      });
      return;
    }
    next();
  },
];

export const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email address')
    .normalizeEmail(),
  body('password').trim().notEmpty().withMessage('Password is required'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid input data',
        details: errors.array(),
      });
      return;
    }
    next();
  },
];

export const validateCreateNote = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ max: 1048576 }) // 1MB
    .withMessage('Content must not exceed 1MB'),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Title must not exceed 255 characters'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid input data',
        details: errors.array(),
      });
      return;
    }
    next();
  },
];

export const validateUpdateNote = [
  body('content')
    .optional()
    .trim()
    .isLength({ max: 1048576 })
    .withMessage('Content must not exceed 1MB'),
  body('title')
    .optional()
    .trim()
    .isLength({ max: 255 })
    .withMessage('Title must not exceed 255 characters'),
  body('pinned').optional().isBoolean().withMessage('Pinned must be a boolean'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid input data',
        details: errors.array(),
      });
      return;
    }

    // At least one field must be present
    const { content, title, pinned } = req.body;
    if (
      content === undefined &&
      title === undefined &&
      pinned === undefined
    ) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'At least one field (content, title, or pinned) must be provided',
      });
      return;
    }

    next();
  },
];

export const validateNoteId = [
  param('id').isUUID().withMessage('Note ID must be a valid UUID'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid note ID',
        details: errors.array(),
      });
      return;
    }
    next();
  },
];
