import dotenv from "dotenv";
import pkg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "../db/schema.js";

dotenv.config();
const { Pool } = pkg;

// Single shared pool + Drizzle instance. Import { db } anywhere to run queries.
// To reuse this query layer on desktop/mobile you swap ONLY this file's driver:
//   Electron  → drizzle-orm/better-sqlite3
//   Capacitor → drizzle-orm/sqlite-proxy + @capacitor-community/sqlite
// The schema and all module services stay exactly the same.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const db = drizzle(pool, { schema });

// Called once at startup (server.js) to fail fast if the DB is unreachable.
const connectDB = async () => {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not defined in environment variables");
    }
    const client = await pool.connect();
    await client.query("SELECT 1");
    client.release();
    console.log("PostgreSQL connected");
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
