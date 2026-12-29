import pg from "pg";
import { env } from "../config/env.js";

const { Pool } = pg;

// Use in-memory fallback if DB not available
export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle PostgreSQL client", err);
});

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<pg.QueryResult<T>> {
  const start = Date.now();
  try {
    const result = await pool.query<T>(text, params);
    const duration = Date.now() - start;
    if (env.NODE_ENV === "development") {
      console.log(
        `[db] ${text.slice(0, 60)}... (${duration}ms, ${result.rowCount} rows)`,
      );
    }
    return result;
  } catch (error) {
    // Return empty result for now if DB not available
    throw error;
  }
}

export async function getClient(): Promise<pg.PoolClient> {
  return pool.connect();
}
