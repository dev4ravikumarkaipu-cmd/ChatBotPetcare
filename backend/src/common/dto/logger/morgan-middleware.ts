import morgan from "morgan";
import logger from "./winston-logger";

// Custom Morgan stream to pipe logs into Winston
const stream = {
  write: (message: string) => logger.http(message.trim()),
};

// Morgan configuration
const morganMiddleware = morgan(":method :url :status :response-time ms", { stream });

export default morganMiddleware;
