import type { FastifyInstance, FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import * as handler from "@/routes/users/handler";
import { signinSchema, signupSchema } from "./validation";

const userRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
	fastify.withTypeProvider<ZodTypeProvider>().route({
		url: "/auth/signup",
		method: "POST",
		schema: {
			body: signupSchema,
		},
		handler: handler.signup,
	});
	fastify.withTypeProvider<ZodTypeProvider>().route({
		url: "/auth/signin",
		method: "POST",
		schema: {
			body: signinSchema,
		},
		handler: handler.signin,
	});
	fastify.withTypeProvider<ZodTypeProvider>().route({
		url: "/auth/verify-email",
		method: "POST",
		handler: handler.verifyEmail,
	});
};

export default fp(userRoutes, {
	fastify: "5.x",
	name: "user-routes",
});
