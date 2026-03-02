// @ts-check
import serveStatic from "serve-static";
import { serveApp } from "../controllers/spa.controller.js";

/**
 * Registers static file serving and SPA fallback.
 * @param {import("express").Express} app
 * @param {import("../config/shopify.config.js").default} shopify
 * @param {{ STATIC_PATH: string }} appConfig
 */
export function registerSpaRoutes(app, shopify, appConfig) {
  app.use(shopify.cspHeaders());
  app.use(serveStatic(appConfig.STATIC_PATH, { index: false }));
  app.use(
    "/*",
    shopify.ensureInstalledOnShop(),
    serveApp(appConfig.STATIC_PATH, process.env.SHOPIFY_API_KEY || "")
  );
}
