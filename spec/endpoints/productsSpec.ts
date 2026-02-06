import supertest from 'supertest';
import app from '../../src/server';
import { Product } from '../../src/models/product';

const request = supertest(app);

describe('Products endpoints', () => {
    let token = '';
    let productId: number;


    beforeAll(async () => {
        const userRes = await request.post('/users').send({
            first_name: 'Prod',
            last_name: 'Tester',
            password: '123456'
        });

        expect(userRes.status).toBe(200);
        token = (userRes.body as { token: string }).token;
    });

    it('POST /products should create a product', async () => {
        const p: Product = {
            name: 'Endpoint Product',
            price: 100,
            category: 'endpoint'
        };

        const res = await request
            .post('/products')
            .set('Authorization', `Bearer ${token}`)
            .send(p);

        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Endpoint Product');
        productId = res.body.id;
    });

    it('GET /products should return list of products', async () => {
        const res = await request.get('/products');
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBeTrue();
    });

    it('GET /products/:id should return a specific product', async () => {
        const res = await request.get(`/products/${productId}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(productId);
        expect(res.body.name).toBe('Endpoint Product');
    });
});
