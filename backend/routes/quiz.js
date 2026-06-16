/**
 * SE ChatBot Pro — Quiz Routes
 * POST /api/quiz/generate  — Generate quiz questions
 * POST /api/quiz/evaluate  — Evaluate a short answer (optional)
 */

const express = require("express");
const {
    handleQuizGenerate,
    handleQuizEvaluate,
} = require("../controllers/quizController");
const {
    validateQuizRequest,
} = require("../middleware/validateInput");
const { chatLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

/**
 * POST /api/quiz/generate
 * Generate quiz questions on Software Engineering topics.
 * Rate limited: 10 requests per minute.
 */
router.post("/generate", chatLimiter, validateQuizRequest, handleQuizGenerate);

/**
 * POST /api/quiz/evaluate
 * Evaluate a short answer using AI (optional feature).
 * Rate limited: 10 requests per minute.
 */
router.post("/evaluate", chatLimiter, handleQuizEvaluate);

module.exports = router;