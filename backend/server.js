import path from "path";
import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import routes from "./routes/routes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();
const APP_ROOT = process.env.APP_ROOT || path.resolve();
const STATIC_DIR =
  process.env.STATIC_DIR || path.join(APP_ROOT, "production_frontend");

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOrigins = process.env.FRONTEND_URLS
  ? process.env.FRONTEND_URLS.split(",")
  : true;
app.use(cors({ origin: corsOrigins, credentials: true }));

// Health check
app.get("/api/health", (_req, res) => res.status(200).json({ status: "ok" }));

// All API routes mounted under /api
app.use("/api", routes);

// Serve built frontend in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(STATIC_DIR, { maxAge: "10m" }));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(STATIC_DIR, "index.html"));
  });
}

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || "development"} mode on http://localhost:${PORT}`
  );
});
