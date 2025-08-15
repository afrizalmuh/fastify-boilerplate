/* eslint-disable no-console */
import fs from "fs";
import path from "path";

const MIGRATIONS_DIR = path.resolve(__dirname, "../migrations");

function timestamp() {
	const d = new Date();
	const pad = (n: number) => String(n).padStart(2, "0");
	return (
		d.getFullYear().toString() +
		pad(d.getMonth() + 1) +
		pad(d.getDate()) +
		pad(d.getHours()) +
		pad(d.getMinutes()) +
		pad(d.getSeconds())
	);
}

function toSafeName(input: string) {
	return input
		.trim()
		.replace(/\s+/g, "_")
		.replace(/[^a-zA-Z0-9_]/g, "")
		.toLowerCase();
}

function fileTemplate(name: string) {
	// name is already sanitized
	return `import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  const { schemaName } = knex.userParams;

  // Put your SQL here (example commented out)
  // await knex.raw(\`CREATE TABLE IF NOT EXISTS "\${schemaName}".${name} CASCADE\`);
}

export async function down(knex: Knex): Promise<void> {
  // const { schemaName } = knex.userParams;

  // Rollback SQL here (example)
  // await knex.raw(\`DROP TABLE IF EXISTS "\${schemaName}".${name} CASCADE\`);
}
`;
}

async function main() {
	const rawName = process.argv[2];
	if (!rawName) {
		console.error("Usage: npm run migrate:make <migration_name>");
		process.exit(1);
	}
	const name = toSafeName(rawName);

	if (!fs.existsSync(MIGRATIONS_DIR)) {
		fs.mkdirSync(MIGRATIONS_DIR, { recursive: true });
	}

	const file = `${timestamp()}_${name}.ts`;
	const fullPath = path.join(MIGRATIONS_DIR, file);

	fs.writeFileSync(fullPath, fileTemplate(name), "utf8");
	console.log(`✅ Created ${fullPath}`);
}

main();
