import "dotenv/config";
import { migrateDatabase } from "@/lib/database/knex";

const runMigrations = async () => {
	// Take schema name from CLI argument or default to 'public'
	const schemaName = process.argv[2] || "public";
	console.log(`➡️ Running migrations for schema: "${schemaName}"`);

	try {
		await migrateDatabase(schemaName);
		console.log("✅ Migration finished");
	} catch (err) {
		console.error("❌ Migration failed:", err);
		process.exit(1);
	}
};

runMigrations();
