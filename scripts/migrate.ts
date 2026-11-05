import { resolve } from 'node:path';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

export const db = drizzle(connectionString);

try {
  console.log('Running database migrations...');

  await migrate(db, {
    migrationsFolder: resolve(import.meta.dir, '../drizzle'),
  });

  console.log('Database migrations completed successfully');
} catch (error) {
  console.error('Database migration failed:', error);
  process.exitCode = 1;
}
