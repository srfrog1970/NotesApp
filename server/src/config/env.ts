import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_DATABASE: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  JWT_REFRESH_SECRET: string;
  JWT_REFRESH_EXPIRES_IN: string;
  CLIENT_URL: string;
  CORS_ORIGIN: string;
}

const getEnv = (key: string, defaultValue?: string, allowEmpty = false): string => {
  const value = process.env[key] || defaultValue;
  if (!value && !allowEmpty) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value || '';
};

const getEnvAsNumber = (key: string, defaultValue?: number): number => {
  const value = process.env[key];
  if (!value && defaultValue !== undefined) {
    return defaultValue;
  }
  const parsed = parseInt(value || '', 10);
  if (isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be a valid number`);
  }
  return parsed;
};

export const env: EnvConfig = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: getEnvAsNumber('PORT', 5000),
  DB_HOST: getEnv('DB_HOST', 'localhost'),
  DB_PORT: getEnvAsNumber('DB_PORT', 5432),
  DB_USERNAME: getEnv('DB_USERNAME', 'postgres'),
  DB_PASSWORD: getEnv('DB_PASSWORD', 'postgres', true),
  DB_DATABASE: getEnv('DB_DATABASE', 'notesnook_dev'),
  JWT_SECRET: getEnv('JWT_SECRET', 'change-me-in-production'),
  JWT_EXPIRES_IN: getEnv('JWT_EXPIRES_IN', '7d'),
  JWT_REFRESH_SECRET: getEnv(
    'JWT_REFRESH_SECRET',
    'change-me-in-production-refresh'
  ),
  JWT_REFRESH_EXPIRES_IN: getEnv('JWT_REFRESH_EXPIRES_IN', '30d'),
  CLIENT_URL: getEnv('CLIENT_URL', 'http://localhost:5173'),
  CORS_ORIGIN: getEnv('CORS_ORIGIN', 'http://localhost:5173'),
};

// Validate critical environment variables
if (env.NODE_ENV === 'production') {
  const criticalVars = ['JWT_SECRET', 'JWT_REFRESH_SECRET', 'DB_PASSWORD'];
  const defaults = ['change-me-in-production', 'change-me-in-production-refresh'];

  criticalVars.forEach((varName) => {
    const value = env[varName as keyof EnvConfig] as string;
    if (defaults.includes(value) || !value) {
      throw new Error(
        `Production error: ${varName} must be set to a secure value`
      );
    }
  });
}
