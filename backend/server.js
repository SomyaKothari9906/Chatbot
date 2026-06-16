/**
 * SE ChatBot Pro — Main Server
 * Express server with all middleware and route configuration.
 */

// Load environment variables FIRST
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

// Import middleware
const { getLogger } = require("./middleware/logger");
const { generalLimiter } = require("./middleware/rateLimiter");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

// Import routes
const chatRoutes = require("./routes/chat");
const quizRoutes = require("./routes/quiz");
const verifyRoutes = require("./routes/verify");
const healthRoutes = require("./routes/health");

const app = express();
const PORT = process.env.PORT || 5000;

// ═══════════════════════════════════════════════════
// MIDDLEWARE
// ═══════════════════════════════════════════════════

// Security headers (Helmet)
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        contentSecurityPolicy: false, // Disable CSP for API-only server
    })
);

// CORS configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN
            ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim())
            : "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
        credentials: true,
        maxAge: 86400, // 24 hours preflight cache
    })
);

// Request logging
app.use(getLogger());

// JSON body parsing
app.use(express.json({ limit: process.env.MAX_REQUEST_SIZE || "10mb" }));

// URL encoded body parsing (for form data)
app.use(
    express.urlencoded({
        extended: true,
        limit: process.env.MAX_REQUEST_SIZE || "10mb",
    })
);

// General rate limiting (applied to all routes)
app.use(generalLimiter);

// ═══════════════════════════════════════════════════
// API ROUTES
// ═══════════════════════════════════════════════════

// Health check (no rate limiting)
app.use("/api/health", healthRoutes);

// Chat routes (rate limited)
app.use("/api/chat", chatRoutes);

// Quiz routes (rate limited)
app.use("/api/quiz", quizRoutes);

// Verify routes (rate limited)
app.use("/api/verify", verifyRoutes);

// Root route — API info
app.get("/", (req, res) => {
    res.json({
        name: "SE ChatBot Pro API",
        version: "1.0.0",
        description:
            "AI-powered Software Engineering Assistant API powered by Featherless AI",
        endpoints: {
            health: "GET /api/health",
            chat: "POST /api/chat",
            chatImage: "POST /api/chat/image",
            quizGenerate: "POST /api/quiz/generate",
            quizEvaluate: "POST /api/quiz/evaluate",
            verify: "POST /api/verify",
        },
        documentation: "See PRD.md for full API specifications",
    });
});

// ═══════════════════════════════════════════════════
// ERROR HANDLING
// ═══════════════════════════════════════════════════

// 404 handler for undefined routes
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

// ═══════════════════════════════════════════════════
// SERVER START
// ═══════════════════════════════════════════════════

app.listen(PORT, () => {
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("  SE ChatBot Pro — Backend Server");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`  Status:     Running`);
    console.log(`  Port:       ${PORT}`);
    console.log(`  Env:        ${process.env.NODE_ENV || "development"}`);
    console.log(`  API:        http://localhost:${PORT}/api`);
    console.log(`  Health:     http://localhost:${PORT}/api/health`);
    console.log(
        `  API Key:    ${process.env.FEATHERLESS_API_KEY &&
            process.env.FEATHERLESS_API_KEY !==
            "your_featherless_api_key_here"
            ? "Configured"
            : "NOT CONFIGURED"
        }`
    );
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
});

module.exports = app;