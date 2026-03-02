// @ts-check

/**
 * Registers API routes and session validation for /api/*.
 * Add API route handlers here or in separate controller-mounted routers.
 * @param {import("express").Express} app
 * @param {import("../config/shopify.config.js").default} shopify
 */
export function registerApiRoutes(app, shopify) {
  app.use("/api/*", shopify.validateAuthenticatedSession());
  // Mount API route modules here, e.g. app.use("/api/something", somethingRouter);
}
