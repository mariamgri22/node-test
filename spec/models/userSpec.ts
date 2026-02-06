import { UserStore } from '../../src/models/user';

const store = new UserStore();

describe('User Model', () => {
    let createdUserId: number;

    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });

    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });

    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });

    it('create should add a user', async () => {
        const user = await store.create({
            first_name: 'Model',
            last_name: 'Tester',
            password: 'password123'
        });

        createdUserId = user.id as number;

        expect(user.first_name).toBe('Model');
        expect(user.last_name).toBe('Tester');
    });

    it('show should return the correct user by id', async () => {
        const user = await store.show(createdUserId.toString());
        expect(user.id).toBe(createdUserId);
        expect(user.first_name).toBe('Model');
    });

    it('index should return a list of users', async () => {
        const users = await store.index();
        expect(users.length).toBeGreaterThan(0);
    });
});
