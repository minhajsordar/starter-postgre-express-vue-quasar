import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Used by the db:* scripts (drizzle-kit) for migrations / push / studio.
export default defineConfig({
  schema: "./backend/db/schema.js",
  out: "./backend/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
