// @ts-check
import { readFileSync } from "fs";
import { join } from "path";

/**
 * Serves the SPA index.html with API key injected.
 * @param {string} staticPath - Path to frontend static files
 * @param {string} apiKey - Shopify API key for frontend
 */
export function serveApp(staticPath, apiKey = "") {
  return (_req, res) => {
    const html = readFileSync(join(staticPath, "index.html"), "utf-8");
    const injected = html.replace("%VITE_SHOPIFY_API_KEY%", apiKey);
    res.status(200).set("Content-Type", "text/html").send(injected);
  };
}
