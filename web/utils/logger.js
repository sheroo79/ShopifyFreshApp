// @ts-check

const LEVELS = /** @type {const} */ (["debug", "info", "warn", "error"]);

/**
 * @param {"debug" | "info" | "warn" | "error"} level
 * @param {string} message
 * @param {unknown} [meta]
 */
function log(level, message, meta) {
  const envLevel = process.env.LOG_LEVEL || (process.env.NODE_ENV === "production" ? "info" : "debug");
  const currentIndex = LEVELS.indexOf(envLevel);
  const levelIndex = LEVELS.indexOf(level);

  if (levelIndex < currentIndex) return;

  const payload = {
    level,
    message,
    meta,
    timestamp: new Date().toISOString(),
  };

  const line = JSON.stringify(payload);

  if (level === "error") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  debug(message, meta) {
    log("debug", message, meta);
  },
  info(message, meta) {
    log("info", message, meta);
  },
  warn(message, meta) {
    log("warn", message, meta);
  },
  error(message, meta) {
    log("error", message, meta);
  },
};

