/**
 * SE ChatBot Pro — Input Validation Middleware
 * Uses express-validator to validate request bodies.
 * Returns structured error responses for invalid inputs.
 */

const { body, validationResult } = require("express-validator");
const { ApiError } = require("./errorHandler");

/**
 * Process validation results and throw error if invalid
 */
function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const details = errors.array().map((err) => ({
            field: err.path,
            message: err.msg,
            value: err.value,
        }));
        throw new ApiError(
            400,
            "Validation failed: " +
            details.map((d) => d.message).join(", "),
            details
        );
    }
    next();
}

/**
 * Validation rules for POST /api/chat
 */
const validateChatRequest = [
    body("messages")
        .exists()
        .withMessage("messages field is required")
        .isArray({ min: 1 })
        .withMessage("messages must be a non-empty array"),

    body("messages.*.role")
        .exists()
        .withMessage("role is required for each message")
        .isIn(["user", "assistant", "system"])
        .withMessage('role must be one of: "user", "assistant", "system"'),

    body("messages.*.content")
        .exists()
        .withMessage("content is required for each message")
        .isString()
        .withMessage("content must be a string")
        .trim()
        .isLength({ min: 1, max: 10000 })
        .withMessage("content must be between 1 and 10000 characters"),

    handleValidationErrors,
];

/**
 * Validation rules for POST /api/quiz/generate
 */
const validateQuizRequest = [
    body("topic")
        .exists()
        .withMessage("topic is required")
        .isString()
        .withMessage("topic must be a string")
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage("topic must be between 1 and 200 characters"),

    body("type")
        .exists()
        .withMessage("type is required")
        .isIn(["mcq", "truefalse", "short"])
        .withMessage('type must be one of: "mcq", "truefalse", "short"'),

    body("count")
        .optional()
        .isInt({ min: 1, max: 20 })
        .withMessage("count must be between 1 and 20")
        .toInt(),

    handleValidationErrors,
];

/**
 * Validation rules for POST /api/verify
 */
const validateVerifyRequest = [
    body("query")
        .exists()
        .withMessage("query is required")
        .isString()
        .withMessage("query must be a string")
        .trim()
        .isLength({ min: 1, max: 5000 })
        .withMessage("query must be between 1 and 5000 characters"),

    body("response")
        .exists()
        .withMessage("response is required")
        .isString()
        .withMessage("response must be a string")
        .trim()
        .isLength({ min: 1, max: 10000 })
        .withMessage("response must be between 1 and 10000 characters"),

    handleValidationErrors,
];

/**
 * Validation rules for POST /api/chat/image
 */
const validateImageRequest = [
    body("prompt")
        .exists()
        .withMessage("prompt is required")
        .isString()
        .withMessage("prompt must be a string")
        .trim()
        .isLength({ min: 1, max: 2000 })
        .withMessage("prompt must be between 1 and 2000 characters"),

    handleValidationErrors,
];

module.exports = {
    validateChatRequest,
    validateQuizRequest,
    validateVerifyRequest,
    validateImageRequest,
    handleValidationErrors,
};