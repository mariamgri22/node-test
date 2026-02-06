import client from '../database';
import bcrypt from 'bcrypt';
import { config } from '../config/env';

export type User = {
    id?: number;
    first_name: string;
    last_name: string;
    password: string;
};

export class UserStore {
    /**
     * Retrieves all users from database without passwords.
     */
    async index(): Promise<User[]> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT id, first_name, last_name FROM users';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Cannot get users: ${(err as Error).message}`);
        }
    }

    /**
     * Retrieves single user by ID without password.
     */
    async show(id: string): Promise<User> {
        try {
            const conn = await client.connect();
            const sql =
                'SELECT id, first_name, last_name FROM users WHERE id=($1)';
            const result = await conn.query(sql, [id]);
            conn.release();

            if (result.rows.length === 0) {
                throw new Error(`User ${id} not found`);
            }

            return result.rows[0];
        } catch (err) {
            throw new Error(`Cannot show user ${id}: ${(err as Error).message}`);
        }
    }

    /**
     * Creates new user with hashed password and returns user data.
     */
    async create(u: User): Promise<User> {
        try {
            const conn = await client.connect();
            const sql = `
                INSERT INTO users (first_name, last_name, password_digest)
                VALUES ($1, $2, $3)
                    RETURNING id, first_name, last_name
            `;

            const hash = bcrypt.hashSync(
                u.password + config.BCRYPT_PASSWORD,
                parseInt(config.SALT_ROUNDS, 10)
            );

            const result = await conn.query(sql, [
                u.first_name,
                u.last_name,
                hash
            ]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Unable to create user: ${(err as Error).message}`);
        }
    }

    /**
     * Authenticates user by comparing password with stored hash. harcer unem, check neeed
     */
    async authenticate(
        first_name: string,
        password: string
    ): Promise<User | null> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM users WHERE first_name=($1)';
            const result = await conn.query(sql, [first_name]);
            conn.release();

            if (result.rows.length) {
                const user = result.rows[0];

                const isValid = bcrypt.compareSync(
                    password + config.BCRYPT_PASSWORD,
                    user.password_digest
                );

                if (isValid) {
                    return {
                        id: user.id,
                        first_name: user.first_name,
                        last_name: user.last_name,
                        password: ''
                    };
                }
            }

            return null;
        } catch (err) {
            throw new Error(`Authentication failed: ${(err as Error).message}`);
        }
    }
}
