export class InvariantError {
	constructor(
		public message: string,
		public name: string = "InvariantError",
		public data?: unknown,
	) {
		Object.setPrototypeOf(this, InvariantError.prototype);
	}
}
