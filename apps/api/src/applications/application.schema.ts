import { z } from 'zod';

export const ApplicationStatus = z.enum(['SAVED', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED']);
// One source of truth for what an application looks like on the way IN.


const fields = {
  company: z.string({ error: 'Company is required' }).trim().min(1, 'Company is required').max(100),
  role: z.string({ error: 'Role is required' }).trim().min(1, 'Role is required').max(120),
  city: z.string({ error: 'City is required' }).trim().min(1, 'City is required').max(80),
  url: z.url({ protocol: /^https?$/, message: 'Enter a full link starting with https://' }).optional(),
  status: ApplicationStatus,
  notes: z.string().max(2000).optional(),
  appliedAt: z.coerce.date().optional(),
  nextFollowUpAt: z.coerce.date().optional(),
};
export const CreateApplicationSchema = z.object({
  ...fields,
  status: fields.status.default('SAVED'),
});

// PATCH: every field optional, but at least one must be sent.
export const UpdateApplicationSchema = z
  .object(fields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, { message: 'Send at least one field to update' });

export type CreateApplicationDto = z.infer<typeof CreateApplicationSchema>;
export type UpdateApplicationDto = z.infer<typeof UpdateApplicationSchema>;