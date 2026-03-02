// @ts-check

/**
 * Creates a Shopify webhook verification middleware using the official library.
 *
 * @param {import("../config/shopify.config.js").default} shopify
 * @param {import("@shopify/shopify-api").WebhookHandlersParam} webhookHandlers
 */
export function createShopifyWebhookVerifier(shopify, webhookHandlers) {
  return shopify.processWebhooks({ webhookHandlers });
}

