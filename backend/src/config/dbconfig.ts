import { Dialect } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

interface DBConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  port: number;
  dialect: Dialect;
}

const env = process.env.NODE_ENV || 'development';

const getDbUsername = () => process.env.DB_USER || process.env.DB_USERNAME || '';

const config: Record<string, DBConfig> = {
  development: {
    username: getDbUsername(),
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'dam',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    dialect: (process.env.DB_DIALECT as Dialect) || 'postgres',
  },
  test: {
    username: getDbUsername(),
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'dam_test',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    dialect: (process.env.DB_DIALECT as Dialect) || 'postgres',
  },
  production: {
    username: getDbUsername(),
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'dam',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    dialect: (process.env.DB_DIALECT as Dialect) || 'postgres',
  },
};

export default config[env];

module.exports = config[env];
