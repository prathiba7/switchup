import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { DEMO_USER_ID } from '../common/demo-user.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import {
  CreateApplicationSchema,
  UpdateApplicationSchema,
  type CreateApplicationDto,
  type UpdateApplicationDto,
} from './application.schema.js';
import { ApplicationsService } from './application.service.js';


@Controller('applications') // -> /api/applications
export class ApplicationsController {
  constructor(private readonly applications: ApplicationsService) {}

  @Get()
  list() {
    return this.applications.list(DEMO_USER_ID);
  }

  @Post() // 201 Created by default
  create(@Body(new ZodValidationPipe(CreateApplicationSchema)) body: CreateApplicationDto) {
    return this.applications.create(DEMO_USER_ID, body);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.applications.findOne(DEMO_USER_ID, id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(new ZodValidationPipe(UpdateApplicationSchema)) body: UpdateApplicationDto) {
    return this.applications.update(DEMO_USER_ID, id, body);
  }

  @Delete(':id')
  @HttpCode(204) // success, nothing to send back
  remove(@Param('id') id: string) {
    return this.applications.remove(DEMO_USER_ID, id);
  }
}