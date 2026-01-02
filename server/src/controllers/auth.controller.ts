import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { User } from '../models/User.entity';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { AuthRequest } from '../middleware/auth';

const userRepository = AppDataSource.getRepository(User);

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Check if user already exists
    const existingUser = await userRepository.findOne({ where: { email } });

    if (existingUser) {
      res.status(409).json({
        error: 'DuplicateError',
        message: 'User with this email already exists',
      });
      return;
    }

    // Hash password
    const password_hash = await hashPassword(password);

    // Create new user
    const user = userRepository.create({
      email,
      password_hash,
    });

    await userRepository.save(user);

    // Generate token
    const token = generateToken(user.id);

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
      token,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Register error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to register user',
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await userRepository.findOne({ where: { email } });

    if (!user) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'Invalid email or password',
      });
      return;
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password_hash);

    if (!isPasswordValid) {
      res.status(401).json({
        error: 'UnauthorizedError',
        message: 'Invalid email or password',
      });
      return;
    }

    // Generate token
    const token = generateToken(user.id);

    res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
      token,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Login error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to login',
    });
  }
};

export const getCurrentUser = async (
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

    // Find user by ID
    const user = await userRepository.findOne({ where: { id: userId } });

    if (!user) {
      res.status(404).json({
        error: 'NotFoundError',
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Get current user error:', error);
    res.status(500).json({
      error: 'ServerError',
      message: 'Failed to get user information',
    });
  }
};
