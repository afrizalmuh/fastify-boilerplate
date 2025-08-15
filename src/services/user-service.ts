import * as bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { uuidv7 } from "uuidv7";
import config from "@/config";
import type { IAuthUser, ILoginUser } from "@/interfaces/auth";
import { InvariantError } from "@/lib/exception";
import { logger } from "@/lib/logger";
import type UserRepository from "@/repository/user-repository";

class UserService {
	private userRepository: UserRepository;

	constructor(userRepository: UserRepository) {
		this.userRepository = userRepository;
	}

	static createInstance(userRepository: UserRepository): UserService {
		return new UserService(userRepository);
	}

	linkVerificationEmail(domain: string, email: string) {
		const token = jwt.sign({ email }, config.JWT_SECRET, { expiresIn: "1h" });
		return `https://${domain}/account/verify-email?token=${token}`;
	}

	async signup(payload: IAuthUser) {
		const payloadUser = {
			...payload,
			email: payload.email.toLowerCase(),
		};
		const existEmail = await this.userRepository.getUserByEmail(payloadUser.email);

		if (existEmail) {
			throw new InvariantError("Email already registered");
		}

		const salt = await bcrypt.genSalt(12);
		const hash = await bcrypt.hash(payload.password, salt);

		const user = await this.userRepository.signup({
			...payloadUser,
			password: hash,
		});

		return user;
	}

	async verifyEmail(token: string) {
		try {
			const decoded = jwt.verify(token, config.JWT_SECRET, {
				audience: "fastify-boilerplate",
				issuer: "fastify-boilerplate",
			}) as JwtPayload & {
				session_id: string;
			};
			const email = decoded.session_id.split(":")[0];
			const verify = await this.userRepository.verifyEmail(email);
			if (!verify) {
				throw new InvariantError("Email verification failed");
			}
			return { message: "Email verified successfully" };
		} catch (error) {
			logger.error("Error verifying email:", error);
			throw new InvariantError("Invalid or expired token");
		}
	}

	async signin(payload: ILoginUser) {
		const payloadUser = {
			...payload,
			email: payload.email.toLowerCase(),
		};
		const user = await this.userRepository.getUserByEmail(payloadUser.email);
		if (!user) {
			throw new InvariantError("Email doesn't exist");
		}
		const isValidPassword = await bcrypt.compare(payload.password, user.password);

		if (!isValidPassword) {
			throw new InvariantError("Invalid password");
		}

		await this.userRepository.updateLastLogin(user.email);

		const sessionId = `${user.email}:${uuidv7()}`;
		const accessToken = jwt.sign({ session_id: sessionId }, config.JWT_SECRET, {
			expiresIn: "15m",
			audience: "fastify-boilerplate",
			issuer: "fastify-boilerplate",
		});

		return { user_id: user.user_id, token: accessToken };
	}
}

export default UserService;
