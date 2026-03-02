// @ts-check
import { registerAuthRoutes } from "./auth.routes.js";
import { registerWebhookRoutes } from "./webhook.routes.js";
import { registerApiRoutes } from "./api.routes.js";
import { registerSpaRoutes } from "./spa.routes.js";

/**
 * Registers all application routes in correct order.
 * @param {import("express").Express} app
 * @param {{ shopify: import("../config/shopify.config.js").default, appConfig: import("../config/app.config.js").default }} deps
 */
export function registerRoutes(app, { shopify, appConfig }) {
  registerAuthRoutes(app, shopify);
  registerWebhookRoutes(app, shopify);
  registerApiRoutes(app, shopify);
  registerSpaRoutes(app, shopify, appConfig);
}
