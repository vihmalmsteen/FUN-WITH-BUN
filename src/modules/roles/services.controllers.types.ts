// TS DTO types and kysely types
import { Insertable } from 'kysely';
import { DB } from '../../database/kysely.types';

export type rolesDTO = {
    id: number;
    name: string;
}

export type InsertableRoles = Insertable<DB['roles']>;
