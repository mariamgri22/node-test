import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserStore } from '../models/user';
import { verifyAuthToken } from '../middleware/auth';
import { validateUser, validateAuth, validateId } from '../middleware/validation';
import { config } from '../config/env';
import { CustomError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const store = new UserStore();

/**
 * @param _req - The request object.
 * @param res - The response object.
 * @param next - The next function.
 * @returns A JSON response containing the users.
 * @throws An error if the users cannot be retrieved.
 * @description Retrieves all users from database.
 */
const index = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await store.index();
        res.json({
            success: true,
            data: users
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Retrieves single user by ID from database.
 */
const show = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await store.show(req.params.id);
        if (!user) {
            throw new CustomError(`User with ID ${req.params.id} not found`, 404);
        }
        res.json({
            success: true,
            data: user
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Creates new user and returns JWT token for authentication.
 */
const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await store.create(req.body);
        const token = jwt.sign({ user }, config.TOKEN_SECRET);
        logger.info(`New user created: ${user.first_name} ${user.last_name}`);
        res.status(201).json({
            success: true,
            data: { token, user }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Authenticates user credentials and returns JWT token.
 */
const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    const { first_name, password } = req.body;

    try {
        const user = await store.authenticate(first_name, password);
        if (!user) {
            throw new CustomError('Invalid credentials', 401);
        }

        const token = jwt.sign({ user }, config.TOKEN_SECRET);
        logger.info(`User authenticated: ${user.first_name}`);
        res.json({
            success: true,
            data: { token, user }
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Registers all user-related routes with Express application.
 */
const userRoutes = (app: express.Application) => {
    app.get('/users', verifyAuthToken, index);
    app.get('/users/:id', verifyAuthToken, validateId(), show);
    app.post('/users', validateUser, create);
    app.post('/users/auth', validateAuth, authenticate);
};

export default userRoutes;
