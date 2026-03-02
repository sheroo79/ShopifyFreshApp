// @ts-check
import { logger } from "../utils/logger.js";

/**
 * 404 handler for unmatched routes.
 * @type {import("express").RequestHandler}
 */
export function notFoundHandler(_req, res) {
  return res.status(404).json({ success: false, message: "Route not found" });
}

/**
 * Global error-handling middleware.
 * @type {import("express").ErrorRequestHandler}
 */
export function errorHandler(err, _req, res, _next) {
  logger.error("Unhandled error", { message: err?.message, stack: err?.stack });

  if (res.headersSent) return;

  const status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;
  const message = status === 500 ? "Internal server error" : (err.message || "Error");
  return res.status(status).json({ success: false, message });
}

