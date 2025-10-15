// Export all schemas
export * from './schema/users';
export * from './schema/courses';
export * from './schema/notes';
export * from './schema/relations';

// Export drizzle instance creator
import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema/relations';

export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

export type Database = ReturnType<typeof createDb>;