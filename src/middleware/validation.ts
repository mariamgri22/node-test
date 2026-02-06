import { Request, Response, NextFunction } from 'express';
import { CustomError } from './errorHandler';
 //zod

export const validateUser = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { first_name, last_name, password } = req.body;

    if (!first_name || typeof first_name !== 'string' || first_name.trim().length === 0) {
        throw new CustomError('First name is required and must be a non-empty string', 400);
    }

    if (!last_name || typeof last_name !== 'string' || last_name.trim().length === 0) {
        throw new CustomError('Last name is required and must be a non-empty string', 400);
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        throw new CustomError('Password is required and must be at least 6 characters', 400);
    }

    next();
};


export const validateAuth = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { first_name, password } = req.body;

    if (!first_name || typeof first_name !== 'string') {
        throw new CustomError('First name is required', 400);
    }

    if (!password || typeof password !== 'string') {
        throw new CustomError('Password is required', 400);
    }

    next();
};

export const validateProduct = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { name, price, category } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        throw new CustomError('Product name is required and must be a non-empty string', 400);
    }

    if (price === undefined || typeof price !== 'number' || price <= 0) {
        throw new CustomError('Price is required and must be a positive number', 400);
    }

    if (category && (typeof category !== 'string' || category.trim().length === 0)) {
        throw new CustomError('Category must be a non-empty string if provided', 400);
    }

    next();
};

export const validateOrder = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { status, user_id } = req.body;

    if (!status || typeof status !== 'string') {
        throw new CustomError('Order status is required', 400);
    }

    if (status !== 'active' && status !== 'complete') {
        throw new CustomError("Order status must be either 'active' or 'complete'", 400);
    }

    if (!user_id || typeof user_id !== 'number' || user_id <= 0) {
        throw new CustomError('User ID is required and must be a positive number', 400);
    }

    next();
};


export const validateOrderProduct = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    const { product_id, quantity } = req.body;

    if (!product_id || typeof product_id !== 'number' || product_id <= 0) {
        throw new CustomError('Product ID is required and must be a positive number', 400);
    }

    if (!quantity || typeof quantity !== 'number' || quantity <= 0) {
        throw new CustomError('Quantity is required and must be a positive number', 400);
    }

    next();
};


export const validateId = (paramName: string = 'id') => {
  
    return (req: Request, _res: Response, next: NextFunction): void => {
        const id = req.params[paramName];
        const numId = parseInt(id, 10);

        if (!id || isNaN(numId) || numId <= 0) {
            throw new CustomError(`Invalid ${paramName}: must be a positive number`, 400);
        }

        next();
    };
};

