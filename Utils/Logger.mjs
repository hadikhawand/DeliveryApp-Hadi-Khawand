import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirName = path.dirname(fileURLToPath(import.meta.url));

const LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

export default class Logger {
  #level = "INFO";
  #logFile = null;

  constructor() {
    this.#level = process.env.LOG_LEVEL ?? "INFO";
    try {
      const logsDir = path.join(__dirName, "..", "Logs");
      if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
      const filePath = path.join(logsDir, "app.log");
      this.#logFile = fs.createWriteStream(filePath, { flags: "a" });
    } catch (err) {
      // if file creation fails, fall back to console-only logging
      this.#logFile = null;
      console.error("Logger initialization failed:", err);
    }
  }

  #shouldLog(level) {
    const configured = LEVELS[this.#level] ?? LEVELS.INFO;
    const incoming = LEVELS[level] ?? LEVELS.INFO;
    return incoming >= configured;
  }

  #write(level, message) {
    if (!this.#shouldLog(level)) return;
    const ts = new Date().toISOString();
    const line = `[${ts}] [${level}] ${message}`;
    // Console output
    if (level === "ERROR") console.error(line);
    else if (level === "WARN") console.warn(line);
    else console.log(line);
    // Append to file if available
    if (this.#logFile) {
      try {
        this.#logFile.write(line + "\n");
      } catch (err) {
        // ignore file write errors to avoid crashing the app
      }
    }
  }

  debug(message) {
    this.#write("DEBUG", String(message));
  }

  info(message) {
    this.#write("INFO", String(message));
  }

  warn(message) {
    this.#write("WARN", String(message));
  }

  error(message) {
    this.#write("ERROR", String(message));
  }
}

export const logger = new Logger();
