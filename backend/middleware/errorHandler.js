function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  let status = error.status || error.statusCode || 500;
  let message = error.message || "Internal server error";

  if (error.name === "ValidationError" || error.name === "CastError") {
    status = 400;
    message =
      error.name === "ValidationError"
        ? Object.values(error.errors).map((item) => item.message).join(", ")
        : "Invalid ID or value";
  } else if (error.code === 11000) {
    status = 409;
    message = "A record with this value already exists";
  } else if (error.type === "entity.parse.failed") {
    status = 400;
    message = "Request body contains invalid JSON";
  } else if (status >= 500) {
    message = "An unexpected server error occurred";
    console.error(error);
  }

  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler };
