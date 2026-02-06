import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
    POSTGRES_HOST: string;
    POSTGRES_DB: string;
    POSTGRES_TEST_DB: string;
    POSTGRES_USER: string;
    POSTGRES_PASSWORD: string;
    BCRYPT_PASSWORD: string;
    SALT_ROUNDS: string;
    TOKEN_SECRET: string;
    ENV: string;
    PORT?: string;
}

const requiredEnvVars: (keyof EnvConfig)[] = [
    'POSTGRES_HOST',
    'POSTGRES_DB',
    'POSTGRES_TEST_DB',
    'POSTGRES_USER',
    'POSTGRES_PASSWORD',
    'BCRYPT_PASSWORD',
    'SALT_ROUNDS',
    'TOKEN_SECRET',
    'ENV'
];

/**
 * Validates all required environment variables are present and valid.
 */
export const validateEnv = (): void => {
    const missing: string[] = [];

    requiredEnvVars.forEach((varName) => {
        if (!process.env[varName]) {
            missing.push(varName);
        }
    });

    if (missing.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missing.join(', ')}`
        );
    }

    // Validate SALT_ROUNDS is a number
    const saltRounds = parseInt(process.env.SALT_ROUNDS as string, 10);
    if (isNaN(saltRounds) || saltRounds < 1) {
        throw new Error('SALT_ROUNDS must be a positive number');
    }

    // Validate ENV is valid
    const validEnvs = ['dev', 'test', 'prod'];
    if (!validEnvs.includes(process.env.ENV as string)) {
        throw new Error(`ENV must be one of: ${validEnvs.join(', ')}`);
    }
};

export const config: EnvConfig = {
    POSTGRES_HOST: process.env.POSTGRES_HOST as string,
    POSTGRES_DB: process.env.POSTGRES_DB as string,
    POSTGRES_TEST_DB: process.env.POSTGRES_TEST_DB as string,
    POSTGRES_USER: process.env.POSTGRES_USER as string,
    POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD as string,
    BCRYPT_PASSWORD: process.env.BCRYPT_PASSWORD as string,
    SALT_ROUNDS: process.env.SALT_ROUNDS as string,
    TOKEN_SECRET: process.env.TOKEN_SECRET as string,
    ENV: process.env.ENV as string,
    PORT: process.env.PORT
};

