import { Selectable, Insertable, Updateable } from 'kysely';
import { DB } from '../../database/kysely.types';

export type usersDTO = {
    id: number;
    name: string;
    email: string;
    password: string;
    isActive?: number | null;
    birth?: string | null;
    document: string | null;
    role_id?: number;
    photo_url?: string | null;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export type SelectableUsers = Selectable<DB['users']>;
export type InsertableUsers = Insertable<DB['users']>;
export type UpdateableUsers = Updateable<DB['users']>;
