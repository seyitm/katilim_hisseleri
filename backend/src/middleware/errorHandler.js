function errorHandler(err, _req, res, _next) {
  // Don't leak stack traces or internal details to clients
  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  } else {
    console.error(err.message);
  }
  const status = err.status || 500;
  const message = status === 500 ? 'Sunucu hatası' : err.message;
  res.status(status).json({ error: message });
}

module.exports = errorHandler;
