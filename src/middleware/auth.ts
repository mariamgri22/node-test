import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { CustomError } from './errorHandler';

export interface AuthRequest extends Request {
    user?: {
        id: number;
        first_name: string;
        last_name: string;
    };
}

/**
 * Middleware to verify JWT token and attach user info to request.
 */
export const verifyAuthToken = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            throw new CustomError('Missing authorization header', 401);
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            throw new CustomError('Token is required', 401);
        }

        const decoded = jwt.verify(token, config.TOKEN_SECRET) as {
            user: { id: number; first_name: string; last_name: string };
        };

        // Attach user info to request
        (req as AuthRequest).user = decoded.user;
        next();
    } catch (err) {
        if (err instanceof CustomError) {
            throw err;
        }
        throw new CustomError('Access denied, invalid token', 401);
    }
};
