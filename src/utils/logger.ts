import dotenv from 'dotenv';

dotenv.config();

const isDev = process.env.ENV === 'dev';
const isTest = process.env.ENV === 'test';


export const logger = {
  
    info: (message: string, ...args: unknown[]): void => {
        if (!isTest) {
            console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
        }
    },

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

