/**
 * Global error handler — returns clear error messages instead of generic 500.
 */
export default function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);

  // MySQL not running
  if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
    return res.status(503).json({
      message: 'Database unavailable. Please ensure MySQL is running and .env credentials are correct.',
      detail: err.message,
    });
  }

  // MySQL: unknown database
  if (err.code === 'ER_BAD_DB_ERROR') {
    return res.status(503).json({
      message: `Database "${process.env.DB_NAME}" does not exist. Run the SQL setup script first.`,
      detail: err.message,
    });
  }

  res.status(500).json({
    message: err.message || 'Internal server error',
  });
}
