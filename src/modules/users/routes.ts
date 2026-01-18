import { Elysia } from 'elysia';
import { UsersController } from './controllers';
import { zodUsersParamsId, zodUsersSchema, zodUpdateUsersSchema } from './routes.validation.types';


const usersController = new UsersController();


export const usersRoutes = new Elysia({prefix: '/users'})
    .get('/', () => {
        return usersController.findAll();
    })

    .get('/:id', ({ params }) => {
        const paramsParsed = zodUsersParamsId.parse(params.id)
        return usersController.findById(paramsParsed);
    })

    .post('/', ({ body }) => {
        const bodyParsed = zodUsersSchema.parse(body)
        return usersController.create(bodyParsed);
    })

    .put('/:id', ({ params, body }) => {
        const paramsParsed = zodUsersParamsId.parse(params.id)
        const bodyParsed = zodUpdateUsersSchema.parse(body);
        return usersController.update(paramsParsed, bodyParsed);
    })

    .delete('/:id', ({ params }) => {
        const paramsParsed = zodUsersParamsId.parse(params.id);
        return usersController.delete(paramsParsed);
    })
