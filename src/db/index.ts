import { drizzle } from 'drizzle-orm/node-postgres';
import { relations } from './schema';

export const db = drizzle(
  process.env.DATABASE_URL || 'postgres://localhost:5432/dummy',
  { relations },
);
