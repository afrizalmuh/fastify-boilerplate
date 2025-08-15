export interface IAuthUser {
	user_id: string;
	email: string;
	name: string;
	user_verfied_at: boolean;
	password: string;
	last_login: Date;
	reset_token: string;
}

export interface ILoginUser {
	email: string;
	password: string;
}
