import knex, { type Knex } from "knex";
import path from "path";
import config from "@/config";

const createConnection = (schemaName: string): Knex => {
	const db = knex({
		client: "pg",
		connection: {
			host: config.DB_HOST,
			port: Number(config.DB_PORT),
			user: config.DB_USER,
			password: config.DB_PASSWORD,
			database: config.DB_NAME,
			keepAlive: true,
			connectionTimeoutMillis: 5000,
		},
		// Make sure queries default to this schema (plus public)
		searchPath: [schemaName, "public"],
		migrations: {
			directory: path.resolve(__dirname, "../../migrations"),
			tableName: `${schemaName}_migrations`,
			loadExtensions: [".ts", ".js"],
		},
		pool: {
			min: 1,
			max: 1,
		},
		// optional: tune pool
	});

	return db.withUserParams({ schemaName });
};

export const migrateDatabase = async (schemaName = "public") => {
	const db = createConnection(schemaName);

	try {
		// Create schema safely if it doesn't exist
		await db.raw("CREATE SCHEMA IF NOT EXISTS ??", [schemaName]);

		// Run latest migrations for this schema
		await db.migrate.latest({
			directory: path.resolve(__dirname, "../../migrations"),
			tableName: `${schemaName}_migrations`,
			schemaName, // ensures the migration table lives in this schema
			loadExtensions: [".ts", ".js"],
		});

		console.log(`✅ Migration complete for schema: ${schemaName}`);
	} finally {
		await db.destroy();
	}
};
