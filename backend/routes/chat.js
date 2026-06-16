/**
 * SE ChatBot Pro — Chat Routes
 * POST /api/chat         — Main AI chat
 * POST /api/chat/image   — Image + text chat (optional feature)
 */

const express = require("express");
const multer = require("multer");
const { handleChat, handleChatImage } = require("../controllers/chatController");
const { validateChatRequest, validateImageRequest } = require("../middleware/validateInput");
const { chatLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

// Configure multer for image uploads (memory storage for serverless compatibility)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB max file size
    },
    fileFilter: (req, file, cb) => {
        const allowedMimes = [
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/webp",
        ];
        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(
                new Error(
                    "Invalid file type. Accepted formats: PNG, JPG, JPEG, WEBP"
                ),
                false
            );
        }
    },
});

/**
 * POST /api/chat
 * Send a conversation to the AI and get a response.
 * Rate limited: 10 requests per minute.
 */
router.post("/", chatLimiter, validateChatRequest, handleChat);

/**
 * POST /api/chat/image
 * Upload an image with a text prompt for AI processing (optional feature).
 * Rate limited: 5 requests per minute.
 */
router.post(
    "/image",
    chatLimiter,
    upload.single("image"),
    validateImageRequest,
    handleChatImage
);

module.exports = router;