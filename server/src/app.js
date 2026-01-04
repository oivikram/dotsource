import "dotenv/config";

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import rateLimit from "express-rate-limit";

import { connectMongo, isMongoConnected } from "./mongo.js";
import { authRouter } from "./routes/auth.js";
import { itemsRouter } from "./routes/items.js";

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

connectMongo().catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
});

const app = express();
app.set("trust proxy", 1);

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json({ limit: "256kb" }));
app.use(cookieParser());

app.use(
  rateLimit({
    windowMs: 60_000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, mongo: isMongoConnected() ? "connected" : "disconnected" });
});

app.use("/api/auth", authRouter);
app.use("/api/items", itemsRouter);

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  if (res.headersSent) return;
  res.status(500).json({ error: "Internal Server Error" });
});

export default app;
