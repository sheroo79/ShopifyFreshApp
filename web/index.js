// @ts-check
import express from "express";
import { appConfig, shopify } from "./config/index.js";
import { jsonBodyParser } from "./middlewares/index.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";
import { registerRoutes } from "./routes/index.js";
import { logger } from "./utils/logger.js";

const app = express();

app.use(jsonBodyParser);

registerRoutes(app, { shopify, appConfig });

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(appConfig.PORT, () => {
  logger.info("Backend listening", { port: appConfig.PORT });
});
