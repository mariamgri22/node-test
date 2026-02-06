import supertest from 'supertest';
import app from '../../src/server';
import { User } from '../../src/models/user';
import { Product } from '../../src/models/product';
import { Order } from '../../src/models/order';

const request = supertest(app);

describe('Orders endpoints', () => {
    let token = '';
    let userId: number;
    let productId: number;
    let orderId: number;

    beforeAll(async () => {
        const u: User = {
            first_name: 'OrderApi',
            last_name: 'Tester',
            password: '123456'
        };

        const userRes = await request.post('/users').send(u);
        expect(userRes.status).toBe(200);
        token = userRes.body.token;

        const usersList = await request
            .get('/users')
            .set('Authorization', `Bearer ${token}`);
        userId = usersList.body[usersList.body.length - 1].id;

        const p: Product = {
            name: 'Order Product',
            price: 99,
            category: 'order'
        };

        const prodRes = await request
            .post('/products')
            .set('Authorization', `Bearer ${token}`)
            .send(p);

        expect(prodRes.status).toBe(200);
        productId = prodRes.body.id;
    });

    it('POST /orders should create an order', async () => {
        const o: Order = {
            status: 'active',
            user_id: userId
        };

        const res = await request
            .post('/orders')
            .set('Authorization', `Bearer ${token}`)
            .send(o);

        expect(res.status).toBe(200);
        expect(res.body.user_id).toBe(userId);
        orderId = res.body.id;
    });

    it('POST /orders/:id/products should add product to order', async () => {
        const res = await request
            .post(`/orders/${orderId}/products`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                product_id: productId,
                quantity: 3
            });

        expect(res.status).toBe(200);
        expect(res.body.order_id).toBe(orderId);
        expect(res.body.product_id).toBe(productId);
        expect(res.body.quantity).toBe(3);
    });

    it('GET /orders/current/:user_id should return current active order', async () => {
        const res = await request
            .get(`/orders/current/${userId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.user_id).toBe(userId);
        expect(res.body.status).toBe('active');
    });
});
