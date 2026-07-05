import mysql from 'mysql2/promise';

/**
 * MySQL connection pool.
 * If MySQL is not running, queries will fail gracefully with a clear error message
 * instead of crashing the entire server process.
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'email_agent',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000,
  // SSL required for Aiven cloud MySQL
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

// Test the connection on startup and log a clear message
pool.getConnection()
  .then((conn) => {
    console.log('[Database] MySQL connected successfully.');
    conn.release();
  })
  .catch((err) => {
    console.error(`[Database] ERROR — Cannot connect to MySQL: ${err.message}`);
    console.error('[Database] Make sure MySQL is running and credentials in .env are correct.');
    console.error('[Database] DB_HOST:', process.env.DB_HOST, '| DB_NAME:', process.env.DB_NAME, '| DB_USER:', process.env.DB_USER);
  });

export default pool;
