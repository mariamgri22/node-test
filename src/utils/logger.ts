import dotenv from 'dotenv';

dotenv.config();

const isDev = process.env.ENV === 'dev';
const isTest = process.env.ENV === 'test';

/**
 * Logger utility with different log levels for application events.
 */
export const logger = {
    /**
     * Logs informational messages with timestamp.
     */
    info: (message: string, ...args: unknown[]): void => {
        if (!isTest) {
            console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
        }
    },

    /**
     * Logs error messages with timestamp and details.
     */
    error: (message: string, ...args: unknown[]): void => {
        if (!isTest) {
            console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, ...args);
        }
    },

    warn: (message: string, ...args: unknown[]): void => {
        if (!isTest) {
            console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, ...args);
        }
    },
    debug: (message: string, ...args: unknown[]): void => {
        if (isDev && !isTest) {
            console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`, ...args);
        }
    }
};

