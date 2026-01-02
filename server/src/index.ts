import 'reflect-metadata';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import dotenv from 'dotenv';
import { AppDataSource } from './config/database';
import { env } from './config/env';
import authRoutes from './routes/auth.routes';
import notesRoutes from './routes/notes.routes';
import { authLimiter, apiLimiter } from './middleware/rateLimiter';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

dotenv.config();

const app: Application = express();
const PORT = env.PORT || 5000;

app.use(
  cors({
    origin: env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(helmet());

app.use(compression());

app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
});

app.get('/api', (_req, res) => {
  res.json({
    message: 'Notesnook API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      notes: '/api/notes',
    },
  });
});

// API Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/notes', apiLimiter, notesRoutes);

// 404 Handler (must be after all routes)
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

const startServer = async () => {
  try {
    await AppDataSource.initialize();
    // eslint-disable-next-line no-console
    console.log('✅ Database connection established');

    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`🚀 Server running on port ${PORT}`);
      // eslint-disable-next-line no-console
      console.log(`📝 Environment: ${env.NODE_ENV}`);
      // eslint-disable-next-line no-console
      console.log(`🔗 API: http://localhost:${PORT}/api`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ Error starting server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
