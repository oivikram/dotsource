import express from "express";

import { requireAdmin } from "../auth/middleware.js";
import { Item } from "../models/Item.js";
import { sanitizeUserHtml } from "../security/sanitize.js";
import { isMongoConnected } from "../mongo.js";

export const itemsRouter = express.Router();

const ALLOWED_KINDS = new Set(["component", "block", "section", "template"]);

itemsRouter.use((req, res, next) => {
  if (!isMongoConnected()) {
    return res.status(503).json({ error: "MongoDB not connected. Check server/.env MONGODB_URI" });
  }
  next();
});

function clampString(input, maxLen) {
  if (typeof input !== "string") return "";
  if (input.length <= maxLen) return input;
  return input.slice(0, maxLen);
}

itemsRouter.get("/", async (req, res) => {
  try {
    const kind = req.query.kind;
    const q = {};
    if (kind) {
      if (!ALLOWED_KINDS.has(String(kind))) {
        return res.status(400).json({ error: "Invalid kind" });
      }
      q.kind = String(kind);
    }

    const docs = await Item.find(q).sort({ updatedAt: -1 }).lean();
    res.json({ items: docs });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

itemsRouter.post("/", requireAdmin, async (req, res) => {
  try {
    const { kind, id, title, description, html, reactCode } = req.body || {};

    const safeKind = String(kind || "");
    if (!ALLOWED_KINDS.has(safeKind)) {
      return res.status(400).json({ error: "Invalid kind" });
    }

    const safeId = clampString(id, 80);
    const safeTitle = clampString(title, 120);
    if (!safeId || !safeTitle) {
      return res.status(400).json({ error: "id and title are required" });
    }

    const doc = {
      kind: safeKind,
      id: safeId,
      title: safeTitle,
      description: clampString(description, 400),
      html: clampString(sanitizeUserHtml(html), 50_000),
      reactCode: clampString(reactCode, 50_000),
      createdBy: req.admin?.username || "admin",
    };

    const saved = await Item.findOneAndUpdate(
      { kind: doc.kind, id: doc.id },
      { $set: doc },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    res.json({ item: saved });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

itemsRouter.delete("/:kind/:id", requireAdmin, async (req, res) => {
  try {
    const { kind, id } = req.params;
    if (!ALLOWED_KINDS.has(String(kind))) {
      return res.status(400).json({ error: "Invalid kind" });
    }
    await Item.deleteOne({ kind: String(kind), id: String(id) });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
