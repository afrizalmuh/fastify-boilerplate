import zod from "zod";

export const signupSchema = zod.object({
	email: zod.string().email(),
	name: zod.string().min(1, "Name is required"),
	password: zod.string().min(6).max(30),
});

export const signinSchema = zod.object({
	email: zod.string().email(),
	password: zod.string().min(6).max(30),
});
