# BUNFUNONE

Repo de API REST com stack:

- **[bun](https://bun.com/docs):** Runtime JS performático, package manager, TypeScript, testes, variáveis de ambiente (sem npm, tsx, babel, jest, etc.) e driver sqlite embutido. Menos maduro que `node`, mas com muito DX.
- **[elysia](https://elysiajs.com/):** Framework backend para rotas performático e prático, feito para bun. Integração com swagger para DOC de rotas com `@elysiajs/swagger`.
- **[kysely](https://kysely.dev/):** Query Builder type safe para controllers. Gera tipagens de acordo com o schema do banco de dados (database first).
- **[zod](https://zod.dev/):** Validador de dados de requests em routes.
- **[prisma](https://www.prisma.io/):** ORM bom para migrations.
- **SQLite:** Banco simples.

## Comandos úteis

```bash
bun start user/repo                         # clona repo e reseta git (new projects)
bun add pkg_name                            # add lib
bun remove pkg_name                         # remove lib
bun prisma migrate dev --name mig_name      # gera migrations (codebase first)
bun prisma db pull                          # atualiza schema.prisma conforme alterações no schema do db (database first)
bun prisma generate                         # gera client do kysely para manipulação de dados no db em controllers e tipos conforme db (type safe)
```

## Dependências

| AMBIENTE | LIB                    | DESCRIÇÃO                                                         |
| -------- | ---------------------- | ----------------------------------------------------------------- |
| prod     | @elysiajs/swagger      | elysia routes auto DOCs swagger                                   |
| prod     | @prisma/adapter-libsql | sqlite driver adapter (se usar sqlite)                            |
| prod     | @prisma/client         | Gerador do client do prisma e seu query builder                   |
| prod     | elysia                 | router framework para bun                                         |
| prod     | kysely                 | query builder db typesafe sql friendly                            |
| prod     | kysely-bun-sqlite      | Dialect para adaptar kysely ao bun:sqlite                         |
| prod     | mysql2                 | mysql driver adapter (se usar mysql)                              |
| prod     | pg                     | postgres driver adapter (se usar postgres)                        |
| prod     | zod                    | routes data requests validator                                    |
| dev      | @types/bun             | types/interfaces do bun                                           |
| dev      | bun-types              | types/interfaces do bun                                           |
| dev      | prisma                 | ORM                                                               |
| dev      | prisma-kysely          | Para auto-types do kysely conforme db via config no schema.prisma |
