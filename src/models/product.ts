import client from '../database';

export type Product = {
    id?: number;
    name: string;
    price: number;
    category?: string;
};

/**
 * Product data access layer for database operations.
 */
export class ProductStore {
   //all
    async index(): Promise<Product[]> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM products';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Cannot get products: ${(err as Error).message}`);
        }
    }

    // by id
    async show(id: string): Promise<Product> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM products WHERE id=($1)';
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Cannot show product ${id}: ${(err as Error).message}`);
        }
    }

    /**
     * Creates new product in database and returns created product.
     */
    async create(p: Product): Promise<Product> {
        try {
            const conn = await client.connect();
            const sql = `
        INSERT INTO products (name, price, category)
        VALUES ($1, $2, $3)
        RETURNING *
      `;
            const result = await conn.query(sql, [
                p.name,
                p.price,
                p.category || null
            ]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Unable to create product: ${(err as Error).message}`);
        }
    }
}
