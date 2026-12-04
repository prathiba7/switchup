import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { ApplicationsService } from './application.service.js';

// A fake PrismaService: no database needed. Dependency injection lets the test
// hand the service this fake instead of the real client.
const prismaMock = {
  application: {
    findMany: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
};

describe('ApplicationsService', () => {
  let service: ApplicationsService;

  beforeEach(async () => {
    vi.clearAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [ApplicationsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = moduleRef.get(ApplicationsService);
  });

  it('lists only the given user\'s applications, newest first', async () => {
    prismaMock.application.findMany.mockResolvedValue([]);
    await service.list('user-1');
    expect(prismaMock.application.findMany).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      orderBy: { updatedAt: 'desc' },
    });
  });

  it('attaches the user id when creating', async () => {
    prismaMock.application.create.mockResolvedValue({ id: 'a1' });
    await service.create('user-1', { company: 'N26', role: 'Engineer', city: 'Berlin', status: 'SAVED' });
    expect(prismaMock.application.create).toHaveBeenCalledWith({
      data: { company: 'N26', role: 'Engineer', city: 'Berlin', status: 'SAVED', userId: 'user-1' },
    });
  });

  it('throws 404 when the application belongs to someone else', async () => {
    prismaMock.application.findFirst.mockResolvedValue(null);
    await expect(service.update('user-1', 'a1', { status: 'APPLIED' })).rejects.toBeInstanceOf(NotFoundException);
    expect(prismaMock.application.update).not.toHaveBeenCalled();
  });
});