import "dotenv/config"; // loads .env file and injects all variables into process.env
import http from "node:http"; // built-in Node.js module to create HTTP servers — no framework needed
import { appRouter } from "./Controllers/AppRouter.mjs"; // imports the main dispatch function that handles all incoming requests
import Config from "./Utils/Config.mjs";
import { logger } from "./Utils/Logger.mjs";

const config = Config.getInstance();
const PORT = config.port;

const server = http.createServer(appRouter); // creates the HTTP server and hands every request to appRouter

server.listen(PORT, () => {
  logger.info(`Server running on PORT:${PORT}`);
});

// ---- MISSING ----
// await is unnecessary on http.createServer() — it is synchronous, not a Promise
