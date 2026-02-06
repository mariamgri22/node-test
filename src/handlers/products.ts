import express, { Request, Response, NextFunction } from 'express';
import { ProductStore } from '../models/product';
import { verifyAuthToken } from '../middleware/auth';
import { validateProduct, validateId } from '../middleware/validation';
import { CustomError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const store = new ProductStore();

/**
 * Retrieves all products from database.
 */
const index = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await store.index();
        res.json({
            success: true,
            data: products
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Retrieves single product by ID from database.
 */
const show = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await store.show(req.params.id);
        if (!product) {
            throw new CustomError(`Product with ID ${req.params.id} not found`, 404);
        }
        res.json({
            success: true,
            data: product
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Creates new product in database and returns created product.
 */
const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await store.create(req.body);
        logger.info(`New product created: ${product.name}`);
        res.status(201).json({
            success: true,
            data: product
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Registers all product-related routes with Express application.
 */
const productRoutes = (app: express.Application) => {
    app.get('/products', index);
    app.get('/products/:id', validateId(), show);
    app.post('/products', verifyAuthToken, validateProduct, create);
};

export default productRoutes;
