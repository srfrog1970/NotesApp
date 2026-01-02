import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  // Log error in development
  if (env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.error('Error:', err);
  }

  // Default error response
  let statusCode = 500;
  let errorMessage = 'Internal server error';
  let errorType = 'ServerError';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    errorType = 'ValidationError';
    errorMessage = err.message || 'Validation failed';
  } else if (err.code === '23505') {
    // PostgreSQL unique violation
    statusCode = 409;
    errorType = 'DuplicateError';
    errorMessage = 'Resource already exists';
  } else if (err.code === '23503') {
    // PostgreSQL foreign key violation
    statusCode = 400;
    errorType = 'ReferenceError';
    errorMessage = 'Referenced resource does not exist';
  } else if (err.name === 'UnauthorizedError' || err.statusCode === 401) {
    statusCode = 401;
    errorType = 'UnauthorizedError';
    errorMessage = 'Authentication required';
  } else if (err.statusCode === 403) {
    statusCode = 403;
    errorType = 'ForbiddenError';
    errorMessage = 'Access denied';
  } else if (err.statusCode === 404) {
    statusCode = 404;
    errorType = 'NotFoundError';
    errorMessage = 'Resource not found';
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    errorMessage = err.message || errorMessage;
  }

  const response: ErrorResponse = {
    error: errorType,
    message: errorMessage,
  };

  // Include stack trace in development
  if (env.NODE_ENV !== 'production' && err.stack) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

export const notFoundHandler = (
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  res.status(404).json({
    error: 'NotFoundError',
    message: `Route ${req.method} ${req.path} not found`,
  });
};
