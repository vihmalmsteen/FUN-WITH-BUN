// elysia
import { Elysia } from 'elysia';
import { RolesController } from './controllers';
import { zodRolesInsertSchema, zodRolesUpdateSchema } from './routes.validation.types';


const rolesController = new RolesController();


export const rolesRoutes = new Elysia({prefix: '/roles'})
    .get('/', () => {
        const results = rolesController.findAll();
        return results;
    })
    .get('/:id', ({ params }) => {
        const id = Number(params.id);
        const result = rolesController.findById(id);
        return result;
    })
    .post('/', ({ body }) => {
        const bodyParsed = zodRolesInsertSchema.parse(body);
        const result = rolesController.create(bodyParsed);
        return result;
    })
    .put('/:id', ({ params, body }) => {
        const parsedParamsId = Number(params.id);
        const parsedBody = zodRolesUpdateSchema.parse(body);
        const result = rolesController.update({id: parsedParamsId, name: parsedBody.name});
        return result;
    })
    .delete('/:id', ({ params }) => {
        const id = Number(params.id);
        const result = rolesController.delete(id);
        return result;
    });
