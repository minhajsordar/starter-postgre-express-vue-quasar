import { pgTable, text, doublePrecision, uuid } from "drizzle-orm/pg-core";
import { idColumn, timestamps } from "../../db/columns.js";
import { users } from "../user/user-schema.js";

export const items = pgTable("items", {
  id: idColumn(),
  name: text("name").notNull(),
  description: text("description").default(""),
  price: doublePrecision("price").default(0),
  // Owner. FK to users.id (a UUID). Relations always join on `id`.
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  ...timestamps,
});
