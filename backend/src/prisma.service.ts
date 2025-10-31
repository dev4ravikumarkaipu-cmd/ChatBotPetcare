import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import logger from "./common/dto/logger/winston-logger";

@Injectable()
export class PrismaService extends PrismaClient implements  OnModuleInit,OnModuleDestroy{

    async onModuleInit() {
    await this.$connect();
    logger.info("Prisma Client Connected")
  }

    async onModuleDestroy() {
        await this.$disconnect();
        logger.warn("prisma client Disconnected")
    }
}