import { Request, Response, NextFunction, RequestHandler } from 'express';
import { z, ZodError, ZodTypeAny } from 'zod';
import { CustomError } from './errorHandler';

type Source = 'body' | 'params' | 'query';

const validate =
    (schema: ZodTypeAny, source: Source = 'body'): RequestHandler =>
    (req: Request, _res: Response, next: NextFunction): void => {
        try {
            const parsed = schema.parse((req as unknown as Record<Source, unknown>)[source]);
            (req as unknown as Record<Source, unknown>)[source] = parsed;
            next();
        } catch (err) {
            if (err instanceof ZodError) {
                const message = err.issues.map((i) => i.message).join(', ');
                throw new CustomError(message || 'Validation error', 400);
            }
            throw err;
        }
    };

const userSchema = z.object({
    first_name: z.string().trim().min(1, 'First name is required'),
    last_name: z.string().trim().min(1, 'Last name is required'),
    password: z.string().min(6, 'Password must be at least 6 characters')
});

const authSchema = z.object({
    first_name: z.string().trim().min(1, 'First name is required'),
    password: z.string().min(1, 'Password is required')
});

const productSchema = z.object({
    name: z.string().trim().min(1, 'Product name is required'),
    price: z.coerce.number().positive('Price must be a positive number'),
    category: z
        .string()
        .trim()
        .min(1, 'Category must be a non-empty string')
        .optional()
});

const orderSchema = z.object({
    status: z.enum(['active', 'complete'], {
        message: "Order status must be either 'active' or 'complete'"
    }),
    user_id: z.coerce.number().int().positive('User ID must be a positive number')
});

const orderProductSchema = z.object({
    product_id: z.coerce.number().int().positive('Product ID must be a positive number'),
    quantity: z.coerce.number().int().positive('Quantity must be a positive number')
});

export const validateUser = validate(userSchema, 'body');
export const validateAuth = validate(authSchema, 'body');
export const validateProduct = validate(productSchema, 'body');
export const validateOrder = validate(orderSchema, 'body');
export const validateOrderProduct = validate(orderProductSchema, 'body');

export const validateId = (paramName: string = 'id'): RequestHandler =>
    validate(
        z.object({
            [paramName]: z.coerce
                .number()
                .int()
                .positive(`Invalid ${paramName}: must be a positive number`)
        }),
        'params'
    );

