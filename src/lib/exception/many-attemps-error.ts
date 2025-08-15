import { ClientError } from "./client-error";

export class TooManyAttempsError extends ClientError {
	constructor(
		public message: string,
		public statusCode: number = 429,
	) {
		super(message, statusCode, "Too Many Attemps");

		Object.setPrototypeOf(this, TooManyAttempsError.prototype);
	}
}
