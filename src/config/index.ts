import "dotenv/config";

const dbConfig = {
	DB_HOST: process.env.DB_HOST,
	DB_PORT: process.env.DB_PORT,
	DB_NAME: process.env.DB_NAME,
	DB_USER: process.env.DB_USER,
	DB_PASSWORD: process.env.DB_PASSWORD,
	ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
};

const appConfig = {
	NODE_ENV: process.env.NODE_ENV,
	SERVER_HOST: process.env.SERVER_HOST,
	SERVER_PORT: process.env.SERVER_PORT,
	JWT_SECRET: process.env.JWT_SECRET,
	JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
	RESEND_API_KEY: process.env.RESEND_API_KEY,
};

const config = {
	...appConfig,
	...dbConfig,
};

export default config;
