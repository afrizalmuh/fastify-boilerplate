import type { FastifyReply, FastifyRequest } from "fastify";
import type { IAuthUser, ILoginUser } from "@/interfaces/auth";
import { connectDB } from "@/lib/database/postgres";
import { errorResponse } from "@/lib/response/error-handle";
import { responseSuccess } from "@/lib/response/success-handle";
import UserRepository from "@/repository/user-repository";
import UserService from "@/services/user-service";

export const signup = async (request: FastifyRequest<{ Body: IAuthUser }>, reply: FastifyReply) => {
	try {
		const db = connectDB;
		const userRepository = UserRepository.createInstance(db);
		const userService = UserService.createInstance(userRepository);
		const user = await userService.signup(request.body);
		return responseSuccess(reply, {
			data: user,
			message: "Successfully created user",
			statusCode: 201,
		});
	} catch (error) {
		console.error("Error creating user:", error);
		return errorResponse(request, reply, error);
	}
};

export const verifyEmail = async (
	request: FastifyRequest<{ Body: { token: string } }>,
	reply: FastifyReply,
) => {
	try {
		const db = connectDB;
		const userRepository = UserRepository.createInstance(db);
		const userService = UserService.createInstance(userRepository);
		await userService.verifyEmail(request.body.token);
		return responseSuccess(reply, {
			message: "Email successfully verified",
			statusCode: 200,
		});
	} catch (error) {
		console.error("Error verifying email:", error);
		return errorResponse(request, reply, error);
	}
};

export const signin = async (
	request: FastifyRequest<{ Body: ILoginUser }>,
	reply: FastifyReply,
) => {
	try {
		const db = connectDB;
		const userRepository = UserRepository.createInstance(db);
		const userService = UserService.createInstance(userRepository);
		const user = await userService.signin(request.body);
		return responseSuccess(reply, {
			data: user,
			message: "Successfully signed in user",
			statusCode: 200,
		});
	} catch (error) {
		console.error("Error signing in user:", error);
		return errorResponse(request, reply, error);
	}
};
