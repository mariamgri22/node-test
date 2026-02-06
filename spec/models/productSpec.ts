import { ProductStore } from '../../src/models/product';

const store = new ProductStore();

describe('Product Model', () => {
    let createdProductId: number;

    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });

    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });

    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });

    it('create should add a product', async () => {
        const product = await store.create({
            name: 'Test Product',
            price: 50,
            category: 'test'
        });

        createdProductId = product.id as number;

        expect(product.name).toBe('Test Product');
    });

    it('show should return the correct product by id', async () => {
        const product = await store.show(createdProductId.toString());
        expect(product.id).toBe(createdProductId);
        expect(product.name).toBe('Test Product');
    });

    it('index should return a list of products', async () => {
        const products = await store.index();
        expect(products.length).toBeGreaterThan(0);
    });
});
