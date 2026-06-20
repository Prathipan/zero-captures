import pg from "pg";
import { config } from "process";

const { Pool } = pg;
const databaseUrl = process.env.DATABASE_URL || config?.env?.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is required.");
}

export const pool = new Pool({ connectionString: databaseUrl });

export async function query(sql, params) {
  const client = await pool.connect();
  try {
    const result = await client.query(sql, params);
    return result;
  } finally {
    client.release();
  }
}
