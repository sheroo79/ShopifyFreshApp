// @ts-check
import { env } from "./env.config.js";

// Use process.env directly so Shopify CLI-injected BACKEND_PORT is always used
const PORT = parseInt(
  process.env.BACKEND_PORT || process.env.PORT || env.BACKEND_PORT || env.PORT || "3000",
  10
);

const isProduction = process.env.NODE_ENV === "production";
const STATIC_PATH = isProduction
  ? `${process.cwd()}/frontend/dist`
  : `${process.cwd()}/frontend/`;

export default {
  PORT,
  STATIC_PATH,
  isProduction,
};
