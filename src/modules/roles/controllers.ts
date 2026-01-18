// kysely
import { db } from '../../database/kysely.client';
import { rolesDTO, InsertableRoles } from './services.controllers.types';
import { RolesService } from './services';

const rolesService = new RolesService();

export class RolesController {
    async findAll() {
        const results = await db.selectFrom('roles').selectAll().execute();
        return results;
    }

    async findById(id: number) {
        const result = await db.selectFrom('roles').where('id', '=', id).selectAll().execute();
        return result;
    }

    async create(data: InsertableRoles) {
        const result = await db.insertInto('roles').values(data).executeTakeFirst();
        return result;
    }

    async update(data: rolesDTO) {
        const treatedData = await rolesService.treatingReceivedDataForUpdateOrDelete(data);
        const result = await db.updateTable('roles').set({name: treatedData.name}).where('id', '=', treatedData.id).executeTakeFirst();
        return result;
    }

    async delete(id: number) {
        const result = await db.deleteFrom('roles').where('id', '=', id).executeTakeFirst();
        return result;
    }
}
