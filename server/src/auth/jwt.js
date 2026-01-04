import jwt from "jsonwebtoken";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET");
  }
  return secret;
}

export function signAdminToken(payload) {
  const ttl = process.env.JWT_TTL || "7d";
  return jwt.sign(payload, getJwtSecret(), { expiresIn: ttl });
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret());
}
