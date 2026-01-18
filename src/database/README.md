# Database

## ORM

Prisma ORM usado apenas para migrations. Funciona bem tanto para:

- "database first": Criações de tabelas no db primeiro e depois atualizar schema do script.
- "codebase first": Definições de entidades no [`schema.prisma`](../../prisma/schema.prisma) e efetivamente migrar para o db.

```bash
bun prisma db pull                              # database first
bun prisma migrate dev --name migration_name    # codebase first
```

## Kysely

Query builder SQL friendly. Vantagens:

- [Client](./kysely.client.ts) para operações no db mais performático que o client do prisma.
- Type safe gerando [tipagens TypeScript](./kysely.types.ts).

**Da sua config mínima da versão usada:**

Add dependências:

```bash
bun add prisma-kysely
bun add kysely-bun-sqlite   # Driver opcional. Se usando bun:sqlite
bun add pg                  # Driver opcional. Se usando postgres
bun add mysql2              # Driver opcional. Se usando mysql
```

Ao iniciar o prisma com `prisma init`, no [`schema.prisma`](../../prisma/schema.prisma#L8) gerado, adaptar o gerador do client de prisma para kysely:

```js
generator kysely {
  provider = "prisma-kysely"
  output       = "../src/database"
  fileName     = "kysely.types.ts"
  enumFileName = "kysely.enums.ts" // optional
}
```

Gerar o [`kysely client`](./kysely.client.ts) com prisma:

```bash
bun prisma generate
```

Configurar o [`kysely client`](./kysely.client.ts) gerado:

```js
import { Kysely } from 'kysely';
import { DB } from './kysely.types';
import { BunSqliteDialect } from 'kysely-bun-sqlite'; // Kysely não suporta SQLite + Bun atualmente. De kysely-bun-sqlite, importar dialect do dirver.
import { Database } from 'bun:sqlite'; // Lib SQLite nativa do bun runtime

const nativeDB = new Database(
    __filename=process.env.KYSELY_DATABASE_URL!, // .env -> KYSELY_DATABASE_URL
)
const dialect = new BunSqliteDialect({
    database: nativeDB
});

// db = client kysely
export const db = new Kysely<DB>({
  dialect,
})
```

Agora, em controllers é possível usar o client do kysely com bun:sqlite:

```js
import { db } from '../../database/kysely.client';

export class UsersController {
    async findAll() {
        const result = await db
        .selectFrom('roles')
        .selectAll()
        .execute();
        return result;
    }

    async findById(id: number) {
        const result = await db
        .selectFrom('users')
        .selectAll()
        .where('id', '=', id)
        .execute();
        return result;
    }
}
```

**Gerando tipos do kysely:**

Sempre que houver alguma alteração no db (migrations, etc), é necessário regenerar o client com:

```bash
bun prisma generate
```

Isso atualiza os [types/interfaces](./kysely.types.ts). Que podem ser usados em controllers/services ou readaptados (`services.controllers.types.ts`):

```js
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
```
