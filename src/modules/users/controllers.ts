import { InsertableUsers, UpdateableUsers, usersDTO } from './services.controllers.types';
import { db } from '../../database/kysely.client';
import { UsersService } from './services';
import { NotFoundError } from 'elysia';


const usersService = new UsersService();


export class UsersController {
    async findAll() {
        const result = await db.selectFrom('roles').selectAll().execute();
        return result;
    }

    async findById(id: number) {
        const result = await db.selectFrom('users').selectAll().where('id', '=', id).execute();
        return result;
    }

    async create(data: InsertableUsers) {
        const treatedData = await usersService.treatingReceivedDataForInsert(data);
        const result = await db
        .insertInto('users')
        .values(treatedData).executeTakeFirst();
        return {message: 'User created', data: treatedData};
    }

    // todo ->
    async update(id: Partial<usersDTO['id']>, data: UpdateableUsers) {
        const treatedData = await usersService.treatingReceivedDataForUpdate(id, data);
        const { id: _, ...updateData } = treatedData;
        await db.updateTable('users').set(updateData).where('id', '=', id).execute();
        return { message: 'User updated', id };
    }
    // <- todo


    async delete(id: number) {
        const result = await db.selectFrom('users').selectAll().where('id', '=', id).execute();
        if (!result) {
            throw new NotFoundError("User not found");
        }
        await db.deleteFrom('users').where('id', '=', id).execute();
        return { message: 'User deleted', id };
    }
}
