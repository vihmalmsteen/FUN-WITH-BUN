import { Elysia } from 'elysia';
import { usersRoutes } from './modules/users/routes';
import { rolesRoutes } from './modules/roles/routes';
import { swagger } from '@elysiajs/swagger';

const app = new Elysia()
    .use(swagger({ path: '/swagger/' }))
    .use(usersRoutes)
    .use(rolesRoutes)
    .listen(3000)


console.log(
`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}
📜 Swagger docs at http://${app.server?.hostname}:${app.server?.port}/swagger`
)
