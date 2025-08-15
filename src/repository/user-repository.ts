import config from "@/config";
import type { IAuthUser } from "@/interfaces/auth";
import type { TConnectionDb } from "@/interfaces/db";
import { PostgreError } from "@/lib/exception";

class UserRepository {
	private static instance: UserRepository;
	private db: TConnectionDb;
	private constructor(db: TConnectionDb) {
		this.db = db;
	}
	private key = config.ENCRYPTION_KEY;

	static createInstance(connectDB: TConnectionDb): UserRepository {
		if (!UserRepository.instance) {
			UserRepository.instance = new UserRepository(connectDB);
		}
		return UserRepository.instance;
	}

	async signup(payload: IAuthUser) {
		try {
			const sql = `
        with input as (
          select encrypt($<email>, $<key>, 'aes') as email, encrypt($<name>, $<key>, 'aes') as name
        )
        insert into users (email, name, password, created_on)
        select email, name, $<password>, now() from input
        returning user_id, created_on
      `;

			const result = await this.db.query(sql, {
				email: payload.email,
				password: payload.password,
				name: payload.name,
				key: this.key,
			});
			return result;
		} catch (error) {
			throw new PostgreError(error.message, error.code);
		}
	}

	async getUserByEmail(email: string) {
		try {
			const sql = `
        select user_id, encode(decrypt(email, $<key>, 'aes'), 'escape') as email, encode(decrypt(name, $<key>, 'aes'), 'escape') as name, password
        from users
        where email = encrypt($<email>, $<key>, 'aes')
      `;

			const result = await this.db.oneOrNone(sql, {
				email,
				key: this.key,
			});

			return result;
		} catch (error) {
			throw new PostgreError(error.message, error.code);
		}
	}

	async updateLastLogin(email: string) {
		try {
			const sql = `
        update users
        set last_login = now()
        where email = encrypt($<email>, $<key>, 'aes')
      `;

			await this.db.none(sql, { email, key: this.key });
		} catch (error) {
			throw new PostgreError(error.message, error.code);
		}
	}

	async verifyEmail(email: string) {
		try {
			const sql = `
        update users
        set is_verified = true
        where email = encrypt($<email>, $<key>, 'aes')
        returning user_id
      `;

			const result = await this.db.query(sql, {
				email,
				key: this.key,
			});

			return result;
		} catch (error) {
			throw new PostgreError(error.message, error.code);
		}
	}
}

export default UserRepository;
