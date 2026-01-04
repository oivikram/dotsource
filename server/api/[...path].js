import app from "../src/app.js";

export default function handler(req, res) {
	// Depending on platform routing, the Express app may see either:
	// - `/api/health` (prefix preserved), or
	// - `/health` (prefix stripped because this function is mounted at `/api`).
	// Our app routes are defined with the `/api/*` prefix for local dev, so we
	// normalize here for serverless deployment.
	if (typeof req.url === "string" && !req.url.startsWith("/api")) {
		req.url = `/api${req.url}`;
	}

	return app(req, res);
}
