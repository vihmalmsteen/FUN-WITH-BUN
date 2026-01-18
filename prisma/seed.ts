import { sql, SQL } from 'bun';

const db = new SQL(process.env.DATABASE_URL!);

await sql`INSERT INTO roles (name) VALUES ('admin'),('user')`;

console.log(await sql`SELECT * FROM roles`);