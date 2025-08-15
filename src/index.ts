import fastify, { type FastifyInstance } from "fastify";
import type { IncomingMessage, Server, ServerResponse } from "http";
import app from "@/app";
import config from "@/config";
import { logger } from "@/lib/logger";

const host = String(config.SERVER_HOST);
const port = Number(config.SERVER_PORT) || 8000;

const startserver = async () => {
	const server: FastifyInstance<Server, IncomingMessage, ServerResponse> = fastify({
		logger: true,
	});

	server.register(app);

	// Graceful shutdown
	const signals: NodeJS.Signals[] = ["SIGINT", "SIGTERM"];
	for (const signal of signals) {
		process.on(signal, async () => {
			try {
				await server.close();
				server.log.error(`Closed application on ${signal}`);
				process.exit(0);
			} catch (err) {
				server.log.error(`Error closing application on ${signal}`, err);
				process.exit(1);
			}
		});
	}

	try {
		await server.listen({
			port,
			host,
		});
		logger.info(`Server listening on ${host}:${port}`);
	} catch (err) {
		logger.error("Error starting server:", err);
		server.log.error(err);
		process.exit(1);
	}
};

// Handle unhandled rejections
process.on("unhandledRejection", (err) => {
	console.error("Unhandled Rejection:", err);
	process.exit(1);
});

startserver();
