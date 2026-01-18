# 📂 Estrutura

Da estrutura, para gerar modularidade, a definição é:

```ts
📂 modules/
├─ 📂 roles/
│  ├─ 🔀 routes.ts
│  ├─ ⚙️ controllers.ts
│  └─ ⚙️ services.ts
│  ├─ 🏷️ routes.validation.types.ts
│  ├─ 🏷️ services.controllers.types.ts
├─ 📂 users/
│  ├─ 🔀 routes.ts
│  ├─ ⚙️ controllers.ts
│  └─ ⚙️ services.ts
│  ├─ 🏷️ routes.validation.types.ts
│  ├─ 🏷️ services.controllers.types.ts
├─ 📂 auth/
│  ├─ ...
├─ 📂 utils/
│  ├─ ...
├─ 📂 middlewares/
│  ├─ ...
...
```

Dos módulos pré definidos, há as entidades do db `users` e `roles`. Seguem uma ordenação para garantir modularidade. Das tipagens de validação, `zod` é usado somente no runtime durante requests do front nas rotas. Enquanto `controllers` e `services` são validados com types definidos manualmente (TypeScript types) e types gerados pelo query builder kysely.

```js
routes   -->>   controllers   -->>   services
 zod            DTOs+kysely         DTOs+kysely
```

Desde que configurado no [`prisma.schema`](../../prisma/schema.prisma#L8), os [tipos do kysely](../database/kysely.types.ts) são auto gerados conforme a tipagem do banco de dados. Ou seja, o database se torna a fonte da verdade TypeScript (type safe).

| Arquivo          | Recebe de        | Envia para       | Descrição da Validação                                                                                                                                                                                                                                                                                                                             |
| ---------------- | ---------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `routes.ts`      | front            | `controllers.ts` | Camada de rotas, recebendo requisições do front e validando input no runtime com parse do zod. Para cada rota, aciona o controller da operação de CRUD respectiva no db.                                                                                                                                                                           |
| `controllers.ts` | `routes.ts`      | `services.ts`    | Operações de CRUD no database. Cada método de CRUD é acionado por uma rota específica. A informação do request (validada via zod na rota) é tipada com tipos do kysely e demais types. Antes de qualquer operação, aciona o service respectivo para tratamento dos dados do request e devolve o dado tratado para o controller operar no database. |
| `services.ts`    | `controllers.ts` | `controllers.ts` | Camada de lógica antes de operações no DB (tratamento de dados, check de existência/ausência no db, lançamentos de erros, etc.). Recebe Dados do controller acionado por alguma rota, sendo a camada final de um request.                                                                                                                          |
