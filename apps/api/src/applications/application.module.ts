// applications/applications.module.ts
import { Module } from '@nestjs/common';
import { ApplicationsController } from './application.controller.js';
import { ApplicationsService } from './application.service.js';

@Module({
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}