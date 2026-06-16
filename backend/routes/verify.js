/**
 * SE ChatBot Pro — Verify Routes
 * POST /api/verify — Source verification for AI responses
 */

const express = require("express");
const { handleVerify } = require("../controllers/verifyController");
const { validateVerifyRequest } = require("../middleware/validateInput");
const { chatLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

/**
 * POST /api/verify
 * Verify an AI response by generating source references and confidence scores.
 * Rate limited: 10 requests per minute.
 */
router.post("/", chatLimiter, validateVerifyRequest, handleVerify);

module.exports = router;