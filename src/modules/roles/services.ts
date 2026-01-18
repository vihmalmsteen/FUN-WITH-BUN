// logic
import { rolesDTO, InsertableRoles } from './services.controllers.types';
import { db } from '../../database/kysely.client';

export class RolesService {
    async treatingReceivedDataForInsert(data: InsertableRoles) {
        const roleExists = await db.selectFrom('roles').selectAll().where('name', '=', data.name).executeTakeFirst();
        if(roleExists) {
            throw new Error(`Role ${data.name} already exists`);
        }
        return data;
    }

    async treatingReceivedDataForUpdateOrDelete(data: rolesDTO) {
        const idExists = await db
        .selectFrom('roles')
        .selectAll()
        .where('id', '=', data.id)
        .executeTakeFirstOrThrow(((id) => { 
            throw new Error(`Role ${id} not found`) 
        }));
        return data;
    }
}
