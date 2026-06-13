import { uuid, timestamp } from "drizzle-orm/pg-core";
import { v4 as uuidv4 } from "uuid";

/**
 * Shared column helpers — the Postgres parallel of the Mongo template's uuidPlugin.
 *
 * WHY a UUID primary key (not a serial int)?
 *   - This codebase targets offline-first sync across web (Postgres) + desktop
 *     (Electron/SQLite) + mobile (Capacitor/SQLite). Any device must be able to
 *     mint a brand-new primary key locally, offline, with zero coordination.
 *     A UUID does that with no collisions; a SERIAL/auto-increment cannot.
 *   - The UUID is generated in the APP (uuidv4 below), not by the DB, so the
 *     exact same code path works on a phone with no Postgres in sight. Swap the
 *     driver per platform; the schema + key strategy stay identical.
 *
 * Use in every table:
 *   export const things = pgTable("things", { id: idColumn(), ...timestamps });
 */
export const idColumn = () =>
  uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4());

// Standard created/updated columns. updatedAt auto-bumps on every update.
export const timestamps = {
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};
