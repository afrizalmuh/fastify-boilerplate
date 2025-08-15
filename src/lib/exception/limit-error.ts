import { ClientError } from "./client-error";

export class LimitAttempsError extends ClientError {
	constructor(
		public message: string,
		public statusCode: number = 429,
	) {
		super(message, statusCode, "LimitAttempsError");

		Object.setPrototypeOf(this, LimitAttempsError.prototype);
	}
}
