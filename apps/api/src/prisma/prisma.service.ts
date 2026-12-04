import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.js';
// One shared database client for the whole API.
// Prisma 7 talks to Postgres through a "driver adapter": here the standard `pg` driver.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
    super({ adapter });
  }

  // Close the connection pool when the app shuts down (e.g. during a Render redeploy).
  async onModuleDestroy() {
    await this.$disconnect();
  }
}