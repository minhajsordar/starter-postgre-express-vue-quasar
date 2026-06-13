import bcrypt from "bcryptjs";
import { eq, desc } from "drizzle-orm";
import { db } from "../../config/db.js";
import { users } from "./user-schema.js";

// Password helpers. Drizzle has no model hooks (unlike Mongoose), so hashing
// lives here and is called explicitly by the controller before insert.
export const hashPassword = (plain) => bcrypt.hash(plain, 10);
export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

// Data-access layer. Controllers stay thin; all queries live here.
const userService = {
  findByEmail: (email) =>
    db.query.users.findFirst({ where: eq(users.email, email.toLowerCase()) }),

  findById: (id) => db.query.users.findFirst({ where: eq(users.id, id) }),

  list: () => db.query.users.findMany({ orderBy: desc(users.createdAt) }),

  create: async (data) => {
    const [row] = await db
      .insert(users)
      .values({ ...data, email: data.email.toLowerCase() })
      .returning();
    return row;
  },
};

export default userService;
