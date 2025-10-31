import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from "dotenv";
import morganMiddleware from './common/dto/logger/morgan-middleware';
import logger from './common/dto/logger/winston-logger';

dotenv.config();  

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.use(morganMiddleware);
  logger.info("🚀 Application starting...");
  logger.warn("⚠️ Running in development mode");

  const port=process.env.PORT || 5000;
  await app.listen(port);
  logger.info(`✅ Server running on http://localhost:3000`);
}
bootstrap();
