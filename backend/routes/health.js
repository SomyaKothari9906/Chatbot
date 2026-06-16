/**
 * SE ChatBot Pro — Health Check Route
 * GET /api/health — Returns server status and timestamp
 */

const express = require("express");
const { validateApiKey } = require("../utils/apiClient");

const router = express.Router();

/**
 * GET /api/health
 * Health check endpoint for monitoring and deployment verification.
 *
 * Response:
 *   {
 *     status: "ok",
 *     timestamp: "2026-06-15T12:00:00Z",
 *     environment: "development",
 *     apiConfigured: true
 *   }
 */
router.get("/", (req, res) => {
    const apiStatus = validateApiKey();

    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "development",
        apiConfigured: apiStatus.valid,
        uptime: Math.floor(process.uptime()),
    });
});

module.exports = router;