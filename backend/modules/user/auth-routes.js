import express from "express";
import { register, login, validate } from "./auth-controller.js";
import { protect } from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/validate", protect, validate);

export default router;
