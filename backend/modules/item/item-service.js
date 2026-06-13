import { and, eq, ilike, desc } from "drizzle-orm";
import { db } from "../../config/db.js";
import { items } from "./item-schema.js";

// Data-access layer. Same shape as the Mongo template's item-service — only the
// query bodies changed (Drizzle instead of Mongoose). Controllers don't change.
const itemService = {
  list: (userId, search) => {
    const where = search
      ? and(eq(items.userId, userId), ilike(items.name, `%${search}%`))
      : eq(items.userId, userId);
    return db.select().from(items).where(where).orderBy(desc(items.createdAt));
  },

  getById: async (userId, id) => {
    const [row] = await db
      .select()
      .from(items)
      .where(and(eq(items.id, id), eq(items.userId, userId)));
    return row || null;
  },

  create: async (data) => {
    const [row] = await db.insert(items).values(data).returning();
    return row;
  },

  update: async (userId, id, fields) => {
    const [row] = await db
      .update(items)
      .set(fields)
      .where(and(eq(items.id, id), eq(items.userId, userId)))
      .returning();
    return row || null;
  },

  remove: async (userId, id) => {
    const [row] = await db
      .delete(items)
      .where(and(eq(items.id, id), eq(items.userId, userId)))
      .returning();
    return row || null;
  },
};

export default itemService;
