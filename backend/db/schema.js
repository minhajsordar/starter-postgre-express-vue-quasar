// Aggregate every module's tables here. drizzle-kit reads this file to generate
// migrations, and config/db.js passes it to drizzle() to enable the db.query API.
// Add one line per new module.
export * from "../modules/user/user-schema.js";
export * from "../modules/item/item-schema.js";
