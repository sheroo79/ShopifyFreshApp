// @ts-check
import privacyWebhooks from "../services/privacyWebhooks.service.js";
import { createShopifyWebhookVerifier } from "../middlewares/shopifyWebhookVerifier.js";

/**
 * Registers webhook route with Shopify verification.
 * @param {import("express").Express} app
 * @param {import("../config/shopify.config.js").default} shopify
 */
export function registerWebhookRoutes(app, shopify) {
  app.post(shopify.config.webhooks.path, createShopifyWebhookVerifier(shopify, privacyWebhooks));
}
