/**
 * SE ChatBot Pro — Chat Controller
 * Handles POST /api/chat — Main AI chat endpoint.
 * Proxies requests to Featherless AI with the system prompt prepended.
 */

const { chatCompletion, validateApiKey } = require("../utils/apiClient");
const { SYSTEM_PROMPT } = require("../utils/systemPrompt");
const { ApiError } = require("../middleware/errorHandler");

/**
 * POST /api/chat
 * Accepts conversation messages, calls Featherless AI, returns response.
 *
 * Request body:
 *   { messages: [{ role: "user"|"assistant", content: "..." }, ...] }
 *
 * Response:
 *   {
 *     success: true,
 *     data: {
 *       choices: [{ message: { role: "assistant", content: "..." } }]
 *     }
 *   }
 */
async function handleChat(req, res, next) {
    try {
        // Validate API key is configured
        const apiKeyStatus = validateApiKey();
        if (!apiKeyStatus.valid) {
            throw new ApiError(
                503,
                "AI service not configured. " + apiKeyStatus.message
            );
        }

        const { messages } = req.body;

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            throw new ApiError(400, "messages array is required and must not be empty.");
        }

        // Prepend the system prompt to the messages array
        const fullMessages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
        ];

        // Call Featherless AI
        const result = await chatCompletion(fullMessages);

        if (!result.success) {
            throw new ApiError(502, result.error);
        }

        // Return response matching the OpenAI-compatible format
        res.json({
            success: true,
            data: result.data,
        });
    } catch (error) {
        next(error);
    }
}

/**
 * POST /api/chat/image
 * Handles image + text prompt for AI vision (if supported).
 * This is an optional feature.
 */
async function handleChatImage(req, res, next) {
    try {
        const { prompt } = req.body;

        if (!req.file) {
            throw new ApiError(400, "Image file is required.");
        }

        if (!prompt || prompt.trim().length === 0) {
            throw new ApiError(400, "Prompt text is required with the image.");
        }

        // Check API key
        const apiKeyStatus = validateApiKey();
        if (!apiKeyStatus.valid) {
            throw new ApiError(
                503,
                "AI service not configured. " + apiKeyStatus.message
            );
        }

        // Note: Featherless AI may not support vision models.
        // In that case, we inform the user gracefully.
        const imageBase64 = req.file.buffer
            ? req.file.buffer.toString("base64")
            : null;

        if (!imageBase64) {
            throw new ApiError(
                501,
                "Image processing is not fully supported yet. " +
                "The AI service may not support vision models. " +
                "Please describe the image in text instead."
            );
        }

        // Attempt to send as a multimodal message (OpenAI vision format)
        const visionMessages = [
            {
                role: "system",
                content: SYSTEM_PROMPT,
            },
            {
                role: "user",
                content: [
                    {
                        type: "text",
                        text: prompt,
                    },
                    {
                        type: "image_url",
                        image_url: {
                            url: `data:${req.file.mimetype};base64,${imageBase64}`,
                        },
                    },
                ],
            },
        ];

        const result = await chatCompletion(visionMessages, {
            maxTokens: 2048,
        });

        if (!result.success) {
            throw new ApiError(502, result.error);
        }

        res.json({
            success: true,
            data: result.data,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    handleChat,
    handleChatImage,
};