import express from "express";
import authRoutes from "../modules/user/auth-routes.js";
import userRoutes from "../modules/user/user-routes.js";
import itemRoutes from "../modules/item/item-routes.js";

const router = express.Router();

// Register one entry per module. Add new modules here.
const routes = [
  { path: "/user/auth", route: authRoutes },
  { path: "/user", route: userRoutes },
  { path: "/item", route: itemRoutes },
];

routes.forEach(({ path, route }) => router.use(path, route));

export default router;
