import * as z from 'zod';

// interfaces -> validate data on services to pass to controllers
// kysely types (generated from prisma) -> validate data on controllers based on database types before db operations
// zod types -> validate data from on routes requests incoming from frontend

// 1. params validations
export const zodUsersParamsId = z.coerce.number({ error: 'A valid Number type id is required -> 13' });

export const zodUsersSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(6),
  isActive: z.coerce.number().min(0).max(1),
  birth: z.iso.date({ error: 'A valid birth is required -> "YYYY-MM-DD"' }).optional(),
  document: z.string().min(11).max(11),
  role_id: z.int(),
  photo_url: z.string().optional(),
  createdAt: z.iso.date().optional(),
  updatedAt: z.iso.date().optional(),
});

export const zodUpdateUsersSchema = zodUsersSchema.partial();
