import { Pool } from 'pg';
import { config } from './config/env';
import { logger } from './utils/logger';

let database = config.POSTGRES_DB;

if (config.ENV === 'test') {
    database = config.POSTGRES_TEST_DB;
}

const client = new Pool({
    host: config.POSTGRES_HOST,
    database,
    user: config.POSTGRES_USER,
    password: config.POSTGRES_PASSWORD,
    max: 20, 
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
});

client.on('error', (err) => {
    logger.error('Unexpected error on idle client', err);
    process.exit(-1);
});

client.connect()
    .then(() => {
        logger.info('Database connection established');
    })
    .catch((err) => {
        logger.error('Database connection failed:', err);
    });

export default client;
