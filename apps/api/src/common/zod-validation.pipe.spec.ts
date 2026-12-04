import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { CreateApplicationSchema } from '../applications/application.schema.js';
import { ZodValidationPipe } from './zod-validation.pipe.js';

describe('ZodValidationPipe', () => {
  const pipe = new ZodValidationPipe(CreateApplicationSchema);

  it('returns cleaned data with defaults applied', () => {
    const result = pipe.transform({ company: '  N26 ', role: 'Engineer', city: 'Berlin' });
    expect(result).toEqual({ company: 'N26', role: 'Engineer', city: 'Berlin', status: 'SAVED' });
  });

  it('rejects a link without https://', () => {
    expect(() => pipe.transform({ company: 'N26', role: 'Engineer', city: 'Berlin', url: 'n26.com' })).toThrow(
      BadRequestException,
    );
  });
});