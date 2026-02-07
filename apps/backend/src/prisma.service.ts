import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  // Connect to Neon when the app starts
  async onModuleInit() {
    await this.$connect();
  }

  // Disconnect when the app shuts down to prevents data leaks
  async onModuleDestroy() {
    await this.$disconnect();
  }
}