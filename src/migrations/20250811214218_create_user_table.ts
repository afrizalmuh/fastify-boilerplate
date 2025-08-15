import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
	const { schemaName } = knex.userParams;

	// Put your SQL here (example commented out)
	await knex.raw(`
    CREATE EXTENSION IF NOT EXISTS citext;
    CREATE EXTENSION IF NOT EXISTS pgcrypto;
    CREATE TABLE IF NOT EXISTS ${schemaName}.users (
        user_id serial PRIMARY KEY,
        email BYTEA UNIQUE NOT NULL,
        name BYTEA NOT NULL,
        password VARCHAR (255) NOT NULL,
        is_verified BOOLEAN DEFAULT FALSE,
        last_login TIMESTAMP,
        reset_token citext,
        created_on TIMESTAMP NOT NULL,
        updated_at TIMESTAMP
    );
  `);
}

export async function down(knex: Knex): Promise<void> {
	// const { schemaName } = knex.userParams;
	// Rollback SQL here (example)
	// await knex.raw(`DROP TABLE IF EXISTS "${schemaName}".create_user_table CASCADE`);
}
