import express from 'express';
import bodyParser from 'body-parser';
import userRoutes from './handlers/users';
import productRoutes from './handlers/products';
import orderRoutes from './handlers/orders';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { validateEnv } from './config/env';
import { logger } from './utils/logger';

try {
    validateEnv();
} catch (error) {
    logger.error('Environment validation failed:', error);
    process.exit(1);
}

const app: express.Application = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use((_req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (_req.method === 'OPTIONS') {
        res.sendStatus(200);
        return;
    }
    next();

});

app.use(bodyParser.json());

app.use((req, _res, next) => {
    logger.info(`${req.method} ${req.path}`);
    next();
});

userRoutes(app);
productRoutes(app);
orderRoutes(app);

app.get('/', (_req, res) => {
    res.json({
        success: true,
        message: 'Storefront API',
        version: '1.0.0'
    });
});

app.use(notFoundHandler);

app.use(errorHandler);

app.listen(port, () => {
    logger.info(`Server running on port ${port}`);
});

export default app;
