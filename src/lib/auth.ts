import type { FastifyReply, FastifyRequest } from "fastify";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { errorResponse } from "./response/error-handle";

export async function fastifyAuth(request: FastifyRequest, reply: FastifyReply) {
	const authorizationHeader = request.headers["authorization"];

	if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
		return errorResponse(request, reply, {
			statusCode: 401,
			message: "Missing or invalid Authorization header",
			code: "AUTH_MISSING",
		});
	}

	const token = authorizationHeader.split(" ")[1];

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET, {
			audience: "fastify-boilerplate",
			issuer: "fastify-boilerplate",
		}) as JwtPayload & { session_id: string };
		console.log("Decoded JWT:", decoded);

		(request as any).user = decoded;
	} catch (error: any) {
		if (
			error.name === "JsonWebTokenError" ||
			error.name === "TokenExpiredError" ||
			error.name === "NotBeforeError"
		) {
			return errorResponse(request, reply, {
				statusCode: 401,
				message: "Invalid or expired token",
				code: "AUTH_INVALID",
			});
		}
		throw error;
	}
}
