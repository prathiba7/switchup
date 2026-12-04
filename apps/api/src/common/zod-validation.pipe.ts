import { BadRequestException, Injectable, type PipeTransform } from '@nestjs/common'

import { z } from 'zod'

@Injectable()
export class ZodValidationPipe<T extends z.ZodType> implements PipeTransform {
  constructor(private readonly schema: T) {}

  transform(value: unknown): z.output<T> {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      const { fieldErrors, formErrors } = z.flattenError(result.error);
      throw new BadRequestException({
        message: 'Validation failed',
        fieldErrors, // problems with one field, e.g. { company: ['Company is required'] }
        formErrors, // problems with the whole body, e.g. ['Send at least one field to update']
      });
    }
    return result.data;
  }
}
