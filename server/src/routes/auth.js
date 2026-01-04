import express from "express";
import crypto from "node:crypto";

import { signAdminToken, verifyToken } from "../auth/jwt.js";

export const authRouter = express.Router();

function timingSafeEqual(a, b) {
  const aBuf = Buffer.from(String(a));
  const bBuf = Buffer.from(String(b));
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function cookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  };
}

authRouter.post("/admin/login", (req, res) => {
  const { username, password } = req.body || {};

  const adminUser = process.env.ADMIN_USERNAME;
  const adminPass = process.env.ADMIN_PASSWORD;

  if (!adminUser || !adminPass) {
    return res.status(500).json({
      error: "Server auth is not configured (missing ADMIN_USERNAME/ADMIN_PASSWORD)",
    });
  }

  const ok = timingSafeEqual(username, adminUser) && timingSafeEqual(password, adminPass);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = signAdminToken({ role: "admin", username: adminUser });
  res.cookie("admin_token", token, cookieOptions());
  res.json({ ok: true, role: "admin", username: adminUser });
});

authRouter.post("/admin/logout", (_req, res) => {
  res.clearCookie("admin_token", { ...cookieOptions(), maxAge: 0 });
  res.json({ ok: true });
});

authRouter.get("/me", (req, res) => {
  try {
    const token = req.cookies?.admin_token;
    if (!token) return res.json({ authenticated: false });
    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== "admin") return res.json({ authenticated: false });
    return res.json({ authenticated: true, role: "admin", username: decoded.username });
  } catch {
    return res.json({ authenticated: false });
  }
});
