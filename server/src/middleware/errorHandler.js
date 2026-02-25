export function errorHandler(err, req, res, next) {
  console.error(
    JSON.stringify({
      level: 'error',
      message: err.message,
      stack: err.stack,
      path: req.path,
      service: 'ssa-digital-services-api',
      timestamp: new Date().toISOString()
    })
  );

  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: status === 500 ? 'Internal server error' : err.message
    }
  });
}

