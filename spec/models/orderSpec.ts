import { OrderStore, OrderProduct } from '../../src/models/order';
import { UserStore } from '../../src/models/user';
import { ProductStore } from '../../src/models/product';

const orderStore = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Order Model', () => {
    let userId: number;
    let productId: number;
    let orderId: number;

    beforeAll(async () => {
        const user = await userStore.create({
            first_name: 'Order',
            last_name: 'User',
            password: '123456'
        });
        userId = user.id as number;

        const product = await productStore.create({
            name: 'Test Product',
            price: 50,
            category: 'test'
        });
        productId = product.id as number;
    });

    it('should have an index method', () => {
        expect(orderStore.index).toBeDefined();
    });

    it('should create an order', async () => {
        const order = await orderStore.create({
            status: 'active',
            user_id: userId
        });
        orderId = order.id as number;

        expect(order.status).toBe('active');
        expect(order.user_id).toBe(userId);
    });

    it('should add product to order', async () => {
        const added = await orderStore.addProduct({
            order_id: orderId,
            product_id: productId,
            quantity: 2
        } as OrderProduct);

        expect(added.order_id).toBe(orderId);
        expect(added.product_id).toBe(productId);
        expect(added.quantity).toBe(2);
    });

    it('should get current active order by user', async () => {
        const current = await orderStore.currentByUser(userId.toString());
        expect(current.user_id).toBe(userId);
        expect(current.status).toBe('active');
    });
});
