import { drizzle } from 'drizzle-orm/postgres-js';
import { drizzle as neonDrizzle } from 'drizzle-orm/neon-serverless';
import { Pool } from '@neondatabase/serverless';
import postgres from 'postgres';
import * as schema from './schema';

export type Database = ReturnType<typeof createDrizzleClient>;

export function createDrizzleClient(connectionString: string) {
  const sql = postgres(connectionString);
  return drizzle(sql, { schema });
}

export function createNeonDrizzleClient(connectionString: string) {
  const pool = new Pool({ connectionString });
  return neonDrizzle(pool, { schema });
}

export { schema };