import { validateEnv } from './config/env';
import client from './database';
import { ProductStore } from './models/product';
import { UserStore } from './models/user';

async function run(): Promise<void> {
    validateEnv();

    const userStore = new UserStore();
    const productStore = new ProductStore();

    await userStore.create({
        first_name: 'John',
        last_name: 'Doe',
        password: 'password123'
    });

    await userStore.create({
        first_name: 'Jane',
        last_name: 'Smith',
        password: 'secure456'
    });

    // Create demo products
    const products = [
        { name: 'Sample T-Shirt', price: 19.99, category: 'apparel' },
        { name: 'Coffee Mug', price: 9.99, category: 'kitchen' },
        { name: 'Running Shoes', price: 59.99, category: 'footwear' },
        { name: 'Bluetooth Speaker', price: 39.99, category: 'electronics' }
    ];

    for (const p of products) {
        await productStore.create(p);
    }
}

run()
    .then(() => {
        console.log('Seed data inserted successfully');
    })
    .catch((err) => {
        console.error('Seeding failed:', err);
        process.exitCode = 1;
    })
    .finally(async () => {
        await client.end();
    });
