// @ts-check
import { logger } from "../utils/logger.js";

/**
 * Environment variables used by the backend.
 * Validation logs missing vars but does not throw, so Shopify CLI (shopify app dev) can inject env and backend still starts.
 */
export const env = {
  SHOPIFY_API_KEY: process.env.SHOPIFY_API_KEY || "",
  SHOPIFY_API_SECRET: process.env.SHOPIFY_API_SECRET || "",
  SCOPES: process.env.SCOPES || "",
  HOST: process.env.HOST || "",
  BACKEND_PORT: process.env.BACKEND_PORT,
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV || "development",
};

const REQUIRED_VARS = ["SHOPIFY_API_KEY", "SHOPIFY_API_SECRET", "SCOPES", "HOST"];
const missing = REQUIRED_VARS.filter((name) => !env[name]);
if (missing.length > 0) {
  logger.warn("Missing env (app may fail until set)", { missing });
}

