import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { config } from '../config/env';

export interface AppError extends Error {
    statusCode?: number;
    isOperational?: boolean;
}


export class CustomError extends Error implements AppError {
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Central error handler middleware for all application errors.
 */
export const errorHandler = (
    err: AppError,
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    const statusCode = err.statusCode || 500;
    const message = err.isOperational
        ? err.message
        : 'Internal server error';

    if (statusCode >= 500) {
        logger.error('Server error:', {
            message: err.message,
            stack: err.stack,
            statusCode
        });
    } else {
        logger.warn('Client error:', {
            message: err.message,
            statusCode
        });
    }

    res.status(statusCode).json({
        success: false,
        error: {
            message,
            ...(config.ENV === 'dev' && { stack: err.stack })
        }
    });
};


export const notFoundHandler = (
    req: Request,
    res: Response,
    _next: NextFunction
): void => {
    res.status(404).json({
        success: false,
        error: {
            message: `Route ${req.originalUrl} not found`
        }
    });
};

