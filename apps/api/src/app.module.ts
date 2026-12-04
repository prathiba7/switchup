import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { ApplicationsModule } from './applications/application.module.js';
import { PrismaModule } from './prisma/prisma.module.js';



@Module({
  imports: [HealthModule,ApplicationsModule,PrismaModule],
})
export class AppModule {}
