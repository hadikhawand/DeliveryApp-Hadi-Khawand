import "dotenv/config";

export default class Config {
  static #instance = null;

  static getInstance() {
    if (!Config.#instance) Config.#instance = new Config();
    return Config.#instance;
  }

  constructor() {
    // required
    this.port = Number(process.env.PORT);
    this.dbHost = process.env.DB_HOST;
    this.dbPort = Number(process.env.DB_PORT);
    this.dbUser = process.env.DB_USER;
    this.dbPassword = process.env.DB_PASSWORD;
    this.dbName = process.env.DB_NAME;

    // optional with defaults
    this.dbConnLimit = Number(process.env.DB_CONNECTION_LIMIT ?? "10");
    this.dbQueueLimit = Number(process.env.DB_QUEUE_LIMIT ?? "0");
    this.logLevel = process.env.LOG_LEVEL ?? "INFO";
    this.jwtSecret = process.env.JWT_SECRET ?? null;

    this.#validate();
  }

  #validate() {
    const missing = [];
    if (!this.port || Number.isNaN(this.port)) missing.push("PORT");
    if (!this.dbHost) missing.push("DB_HOST");
    if (!this.dbPort || Number.isNaN(this.dbPort)) missing.push("DB_PORT");
    if (!this.dbUser) missing.push("DB_USER");
    if (!this.dbPassword) missing.push("DB_PASSWORD");
    if (!this.dbName) missing.push("DB_NAME");
    if (missing.length) {
      throw new Error(`Missing required config: ${missing.join(", ")}`);
    }
  }
}
