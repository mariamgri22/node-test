import client from '../database';

export type OrderStatus = 'active' | 'complete';

export type Order = {
    id?: number;
    status: OrderStatus;
    user_id: number;
};

export type OrderProduct = {
    id?: number;
    quantity: number;
    order_id: number;
    product_id: number;
};

/**
 * Order data access layer for database operations.
 */
export class OrderStore {
    /**
     * Retrieves all orders from database.
     */
    async index(): Promise<Order[]> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Cannot get orders: ${(err as Error).message}`);
        }
    }

    /**
     * Retrieves single order by ID from database.
     */
    async show(id: string): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT * FROM orders WHERE id=($1)';
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Cannot show order ${id}: ${(err as Error).message}`);
        }
    }

    /**
     * Creates new order in database and returns created order.
     */
    async create(o: Order): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = `
        INSERT INTO orders (status, user_id)
        VALUES ($1, $2)
        RETURNING *
      `;
            const result = await conn.query(sql, [o.status, o.user_id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Unable to create order: ${(err as Error).message}`);
        }
    }

    /**
     * Retrieves order with all associated products and their details.
     */
    async showWithProducts(id: string): Promise<Order & { products?: Array<{ product_id: number; quantity: number; name: string; price: number }> }> {
        try {
            const conn = await client.connect();
            
            const orderSql = 'SELECT * FROM orders WHERE id=($1)';
            const orderResult = await conn.query(orderSql, [id]);
            
            if (orderResult.rows.length === 0) {
                conn.release();
                throw new Error(`Order ${id} not found`);
            }

            const order = orderResult.rows[0];

            const productsSql = `
                SELECT op.product_id, op.quantity, p.name, p.price
                FROM order_products op
                JOIN products p ON op.product_id = p.id
                WHERE op.order_id = $1
            `;
            const productsResult = await conn.query(productsSql, [id]);
            
            conn.release();
            return {
                ...order,
                products: productsResult.rows
            };
        } catch (err) {
            throw new Error(`Cannot show order ${id}: ${(err as Error).message}`);
        }
    }

    /**
     * Adds product to existing order with specified quantity.
     */
    async addProduct(op: OrderProduct): Promise<OrderProduct> {
        try {
            const conn = await client.connect();
            const sql = `
        INSERT INTO order_products (quantity, order_id, product_id)
        VALUES ($1, $2, $3)
        RETURNING *
      `;
            const result = await conn.query(sql, [
                op.quantity,
                op.order_id,
                op.product_id
            ]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(
                `Unable to add product to order: ${(err as Error).message}`
            );
        }
    }

    /**
     * Retrieves current active order for specific user.
     */
    async currentByUser(user_id: string): Promise<Order> {
        try {
            const conn = await client.connect();
            const sql = `
        SELECT * FROM orders
        WHERE user_id = ($1) AND status = 'active'
        ORDER BY id DESC
        LIMIT 1
      `;
            const result = await conn.query(sql, [user_id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(
                `Cannot get current order for user ${user_id}: ${
                    (err as Error).message
                }`
            );
        }
    }

    /**
     * Retrieves all completed orders for specific user.
     */
    async completedByUser(user_id: string): Promise<Order[]> {
        try {
            const conn = await client.connect();
            const sql = `
        SELECT * FROM orders
        WHERE user_id = ($1) AND status = 'complete'
        ORDER BY id DESC
      `;
            const result = await conn.query(sql, [user_id]);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(
                `Cannot get completed orders for user ${user_id}: ${
                    (err as Error).message
                }`
            );
        }
    }
}
