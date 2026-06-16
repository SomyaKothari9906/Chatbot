/**
 * SE ChatBot Pro — Rate Limiter Middleware
 * Uses express-rate-limit to prevent API abuse.
 * Provides two limiters: one for general routes, one for AI chat.
 */

const rateLimit = require("express-rate-limit");

// General rate limiter — applies to all routes
const generalLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX) || 100, // 100 requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: {
            message: "Too many requests. Please try again later.",
            status: 429,
        },
    },
    keyGenerator: (req) => {
        return req.ip || req.headers["x-forwarded-for"] || "unknown";
    },
});

// Stricter rate limiter — applies to AI chat endpoints
const chatLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 10, // 10 chat requests per minute
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: {
            message: "Too many AI chat requests. Please slow down.",
            status: 429,
        },
    },
    keyGenerator: (req) => {
        return req.ip || req.headers["x-forwarded-for"] || "unknown";
    },
});

module.exports = {
    generalLimiter,
    chatLimiter,
};