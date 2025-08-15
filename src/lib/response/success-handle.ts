import type { FastifyReply } from "fastify";
import type { IResponse } from "@/interfaces/http";

export function responseSuccess<TData = unknown>(
	reply: FastifyReply,
	{
		data,
		token,
		message,
		statusCode = 200,
		totalCount,
		title,
		description,
		visibility,
		status,
		sorting,
	}: {
		data?: TData;
		token?: string;
		message: string;
		statusCode?: number;
		totalCount?: number;
		title?: string;
		description?: string;
		visibility?: string;
		status?: string;
		sorting?: string;
	},
) {
	const response: IResponse = {
		success: true,
		statusCode,
		message,
		data,
		title,
		description,
		visibility,
		status,
		sorting,
		token,
		totalCount,
	};

	return reply.code(statusCode).send(response);
}
