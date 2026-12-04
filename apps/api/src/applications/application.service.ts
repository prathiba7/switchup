import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateApplicationDto, UpdateApplicationDto } from './application.schema.js';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });
  }

  create(userId: string, data: CreateApplicationDto) {
    return this.prisma.application.create({ data: { ...data, userId } });
  }

  async findOne(userId: string, id: string) {
    // Filtering by userId too means nobody can read someone else's application.
    const application = await this.prisma.application.findFirst({ where: { id, userId } });
    if (!application) throw new NotFoundException('Application not found');
    return application;
  }

  async update(userId: string, id: string, data: UpdateApplicationDto) {
    await this.findOne(userId, id); // 404 if it isn't yours
    return this.prisma.application.update({ where: { id }, data });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.application.delete({ where: { id } });
  }
}