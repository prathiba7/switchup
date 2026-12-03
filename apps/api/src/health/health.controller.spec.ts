import { Test } from '@nestjs/testing'
import { beforeEach, describe, it, expect } from 'vitest'
import { HealthController } from './health.controller.js'

describe('health controller', () => {
    let controller: HealthController
    beforeEach(async() => {
        const moduleRef = await Test.createTestingModule({
            controllers:[HealthController]
        }).compile()
        controller=moduleRef.get(HealthController)
    })

    it('reports ok', () => {
    const result = controller.check();
    expect(result.status).toBe('ok');
    expect(result.service).toBe('switchup-api');
  });
})