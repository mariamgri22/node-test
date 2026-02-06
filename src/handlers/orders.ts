import express, { Request, Response, NextFunction } from 'express';
import { OrderStore } from '../models/order';
import { verifyAuthToken, AuthRequest } from '../middleware/auth';
import { validateOrder, validateOrderProduct, validateId } from '../middleware/validation';
import { CustomError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const store = new OrderStore();

/**
 * Retrieves all orders from database.
 */
const index = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const orders = await store.index();
        res.json({
            success: true,
            data: orders
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Retrieves single order by ID from database.
 */
const show = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await store.show(req.params.id);
        if (!order) {
            throw new CustomError(`Order with ID ${req.params.id} not found`, 404);
        }
        res.json({
            success: true,
            data: order
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Creates new order in database and returns created order.
 */
const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await store.create(req.body);
        logger.info(`New order created: Order ID ${order.id} for User ID ${order.user_id}`);
        res.status(201).json({
            success: true,
            data: order
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Adds product to existing order with specified quantity.
 */
const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order_id = parseInt(req.params.id as string, 10);
        const { product_id, quantity } = req.body;

        const added = await store.addProduct({
            order_id,
            product_id,
            quantity
        });

        logger.info(`Product ${product_id} added to order ${order_id}`);
        res.status(201).json({
            success: true,
            data: added
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Retrieves current active order for specific user ID.
 */
const currentByUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await store.currentByUser(req.params.user_id);
        if (!order) {
            throw new CustomError(
                `No active order found for user ${req.params.user_id}`,
                404
            );
        }
        res.json({
            success: true,
            data: order
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Retrieves all completed orders for specific user ID.
 */
const completedByUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orders = await store.completedByUser(req.params.user_id);
        res.json({
            success: true,
            data: orders
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Registers all order-related routes with Express application.
 */
const orderRoutes = (app: express.Application) => {
    app.get('/orders', verifyAuthToken, index);
    app.get('/orders/:id', verifyAuthToken, validateId(), show);
    app.post('/orders', verifyAuthToken, validateOrder, create);
    app.post('/orders/:id/products', verifyAuthToken, validateId(), validateOrderProduct, addProduct);
    app.get('/orders/current/:user_id', verifyAuthToken, validateId('user_id'), currentByUser);
    app.get('/orders/completed/:user_id', verifyAuthToken, validateId('user_id'), completedByUser);
};

export default orderRoutes;
