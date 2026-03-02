// @ts-check

/**
 * Registers Shopify OAuth auth routes.
 * @param {import("express").Express} app
 * @param {import("../config/shopify.config.js").default} shopify
 */
export function registerAuthRoutes(app, shopify) {
  app.get(shopify.config.auth.path, shopify.auth.begin());
  app.get(
    shopify.config.auth.callbackPath,
    shopify.auth.callback(),
    shopify.redirectToShopifyOrAppRoot()
  );
}
