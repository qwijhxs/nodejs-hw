import createHttpError from 'http-errors';

export function errorHandler(err, req, res, _next) {
  if (createHttpError.isHttpError(err)) {
    res.status(err.status).json({ "message": err.message || err.name });
    return;
  }

  res.status(500).json({ "message": err.message });
}