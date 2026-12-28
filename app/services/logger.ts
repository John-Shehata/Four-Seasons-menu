/** The only file allowed to use `console`. */
export const log = {
  debug: (...details: unknown[]) => console.debug("[DEBUG]", ...details),
  info: (...details: unknown[]) => console.info("[INFO]", ...details),
  warn: (...details: unknown[]) => console.warn("[WARN]", ...details),
  error: (...details: unknown[]) => console.error("[ERROR]", ...details),
};
