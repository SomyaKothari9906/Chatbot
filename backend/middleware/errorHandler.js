/**
 * SE ChatBot Pro — Global Error Handler Middleware
 * Catches all unhandled errors and returns structured JSON responses.
 */

/**
 * Custom API Error class for throwing structured errors
 */
class ApiError extends Error {
    constructor(statusCode, message, details = null) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.isOperational = true;
    }
}

/**
 * 404 Not Found handler for undefined routes
 */
function notFoundHandler(req, res, next) {
    const error = new ApiError(
        404,
        `Route not found: ${req.method} ${req.originalUrl}`
    );
    next(error);
}

/**
 * Global error handler middleware
 * Should be placed after all routes in Express
 */
function errorHandler(err, req, res, _next) {
    // Default to 500 if no status code set
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    const isProduction = process.env.NODE_ENV === "production";

    // Log the error (always log in development, only errors in production)
    if (!isProduction) {
        console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.error(`[${new Date().toISOString()}] ERROR`);
        console.error(`Status: ${statusCode}`);
        console.error(`Message: ${message}`);
        if (err.stack) {
            console.error(`Stack: ${err.stack}`);
        }
        console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }

    // Build response
    const response = {
        success: false,
        error: {
            message: message,
            status: statusCode,
        },
    };

    // Include details if available and not in production
    if (err.details && !isProduction) {
        response.error.details = err.details;
    }

    // Include stack trace in development only
    if (!isProduction && err.stack) {
        response.error.stack = err.stack;
    }

    res.status(statusCode).json(response);
}

module.exports = {
    ApiError,
    notFoundHandler,
    errorHandler,
};