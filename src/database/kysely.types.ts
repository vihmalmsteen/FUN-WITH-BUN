import type { ColumnType } from "kysely";
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export type Roles = {
    id: Generated<number>;
    name: string;
};
export type User = {
    id: Generated<number>;
    name: string;
    email: string;
    password: string;
    isActive: Generated<number>;
    birth: string | null;
    document: string;
    createdAt: Generated<string>;
    updatedAt: Generated<string>;
    role_id: number;
    photo_url: string | null;
};
export type DB = {
    roles: Roles;
    users: User;
};
