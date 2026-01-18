// zod
import * as z from 'zod';

export const zodRolesParamsId = z.coerce.number({ error: 'A valid Number type id is required -> 13' });

export const zodRolesInsertSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(2)
});

export const zodRolesUpdateSchema = z.object({
    id: z.number(),
    name: z.string().min(2)
});
