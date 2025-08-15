import pgPromise from "pg-promise";
import config from "@/config";

const pgp = pgPromise();

export const connectDB: pgPromise.IDatabase<any> = pgp({
	host: config.DB_HOST,
	port: Number(config.DB_PORT),
	user: config.DB_USER,
	password: config.DB_PASSWORD,
	database: config.DB_NAME,
});
