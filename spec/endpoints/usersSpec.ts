import supertest from 'supertest';
import app from '../../src/server';
import { User } from '../../src/models/user';

const request = supertest(app);

describe('Users endpoints', () => {
    let token = '';
    let userId: number;

    beforeAll(async () => {
        const u: User = {
            first_name: 'Api',
            last_name: 'Tester',
            password: '123456'
        };

        const res = await request.post('/users').send(u);
        expect(res.status).toBe(200);

        token = (res.body as { token: string }).token;

        const listRes = await request
            .get('/users')
            .set('Authorization', `Bearer ${token}`);

        expect(listRes.status).toBe(200);
        const users = listRes.body as { id: number }[];
        userId = users[users.length - 1].id;
    });

    it('POST /users should create user and return token', async () => {
        const u: User = {
            first_name: 'Api2',
            last_name: 'Tester2',
            password: '123456'
        };

        const res = await request.post('/users').send(u);
        expect(res.status).toBe(200);
        expect((res.body as { token: string }).token).toBeDefined();
    });

    it('GET /users should require token and return list of users', async () => {
        const res = await request
            .get('/users')
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBeTrue();
    });

    it('GET /users/:id should return a specific user', async () => {
        const res = await request
            .get(`/users/${userId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.id).toBe(userId);
    });
});
