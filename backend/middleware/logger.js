/**
 * SE ChatBot Pro — Request Logger Middleware
 * Uses Morgan for HTTP request logging.
 * Provides different formats for development and production.
 */

const morgan = require("morgan");

// Custom token for request body (safe logging - truncates large payloads)
morgan.token("body", (req) => {
    if (req.body && Object.keys(req.body).length > 0) {
        const body = { ...req.body };
        // Mask sensitive fields
        if (body.messages && Array.isArray(body.messages)) {
            return `messages[${body.messages.length}]`;
        }
        return JSON.stringify(body).substring(0, 200);
    }
    return "";
});

// Custom token for response time with color
morgan.token("response-time-colored", (req, res) => {
    const time = res.getResponseTime();
    if (time < 500) return `\x1b[32m${time.toFixed(0)}ms\x1b[0m`; // green
    if (time < 2000) return `\x1b[33m${time.toFixed(0)}ms\x1b[0m`; // yellow
    return `\x1b[31m${time.toFixed(0)}ms\x1b[0m`; // red
});

// Development format — detailed, colored output
const devFormat = ":method :url :status :response-time-colored :body";

// Production format — structured JSON for log aggregation
const prodFormat = JSON.stringify({
    method: ":method",
    url: ":url",
    status: ":status",
    responseTime: ":response-time",
    contentLength: ":res[content-length]",
    userAgent: ":user-agent",
    timestamp: ":date[iso]",
});

/**
 * Get the appropriate logger middleware based on environment
 * @returns {Function} Morgan middleware
 */
function getLogger() {
    const env = process.env.NODE_ENV || "development";

    if (env === "production") {
        return morgan(prodFormat, {
            skip: (req, res) => res.statusCode < 400, // Only log errors in production
        });
    }

    return morgan(devFormat, {
        skip: (req) => req.url === "/api/health", // Skip health checks in dev logs
    });
}

module.exports = { getLogger };