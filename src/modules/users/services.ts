import { password } from 'bun';
import { InsertableUsers, UpdateableUsers, usersDTO } from './services.controllers.types';
import { db } from '../../database/kysely.client';
import { NotFoundError } from 'elysia';



export class UsersService {
    async treatingReceivedDataForInsert(data: InsertableUsers) {
        const treatedData = {...data, password: await password.hash(data.password)};
        return treatedData;
    }

    async treatingReceivedDataForUpdate(id: usersDTO['id'], data: UpdateableUsers) {

        let actual_user = await db
        .selectFrom('users')
        .selectAll()
        .where('id', '=', id)
        .executeTakeFirstOrThrow(((id) => {
            throw new NotFoundError(`User ${id} not found`)}
        ));
        
        const treatedData = {
            id,
            name: data.name !== undefined ? data.name : actual_user.name,
            email: data.email !== undefined ? data.email : actual_user.email,
            isActive: data.isActive !== undefined ? data.isActive : actual_user.isActive,
            document: data.document !== undefined ? data.document : actual_user.document,
            role_id: data.role_id !== undefined ? data.role_id : actual_user.role_id,
            birth: data.birth !== undefined ? data.birth : actual_user.birth,
            photo_url: data.photo_url !== undefined ? data.photo_url : actual_user.photo_url,
        };

        return treatedData;
    }
}
