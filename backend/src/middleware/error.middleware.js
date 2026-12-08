const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Invalid MongoDB ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid Student ID";
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  // Send response at the end
 const isProduction = process.env.NODE_ENV === "production";

res.status(statusCode).json({
    success: false,
    message: isProduction && statusCode === 500
        ? "Internal Server Error"
        : message
});
};

module.exports = errorMiddleware;
