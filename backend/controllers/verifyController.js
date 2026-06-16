/**
 * SE ChatBot Pro — Verify Controller
 * Handles POST /api/verify — Source verification for AI responses.
 * Uses AI to generate verification data (sources, confidence, reliability).
 */

const { chatCompletion, validateApiKey } = require("../utils/apiClient");
const { getVerifySystemPrompt } = require("../utils/systemPrompt");
const { ApiError } = require("../middleware/errorHandler");

/**
 * POST /api/verify
 * Verifies an AI response by generating source references and confidence scores.
 *
 * Request body:
 *   { query: "What is SDLC?", response: "SDLC stands for..." }
 *
 * Response:
 *   {
 *     success: true,
 *     data: {
 *       sources: [
 *         {
 *           title: "IBM SDLC Guide",
 *           url: "https://...",
 *           domain: "ibm.com",
 *           reliability: 9
 *         }
 *       ],
 *       confidence: 94,
 *       consensus: "Strong"
 *     }
 *   }
 */
async function handleVerify(req, res, next) {
    try {
        // Validate API key
        const apiKeyStatus = validateApiKey();
        if (!apiKeyStatus.valid) {
            throw new ApiError(
                503,
                "AI service not configured. " + apiKeyStatus.message
            );
        }

        const { query, response } = req.body;

        if (!query || !response) {
            throw new ApiError(
                400,
                "Both 'query' and 'response' fields are required."
            );
        }

        // Build verification prompt
        const verifyPrompt = getVerifySystemPrompt(query, response);

        const messages = [
            { role: "system", content: verifyPrompt },
            {
                role: "user",
                content: `Verify the following:\nQuery: ${query}\nResponse: ${response}`,
            },
        ];

        const result = await chatCompletion(messages, {
            maxTokens: 2048,
            temperature: 0.3, // Lower temperature for more consistent output
        });

        if (!result.success) {
            throw new ApiError(502, result.error);
        }

        // Extract AI response
        const aiResponse =
            result.data?.choices?.[0]?.message?.content || "";

        // Parse the verification data
        const verificationData = parseVerifyResponse(aiResponse);

        if (!verificationData) {
            throw new ApiError(
                502,
                "Failed to generate verification data. The AI returned an invalid response."
            );
        }

        // Validate and clean the verification data
        const cleanedData = cleanVerifyData(verificationData);

        res.json({
            success: true,
            data: cleanedData,
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Parse the AI's verification response into structured data
 * @param {string} response - Raw AI response text
 * @returns {object|null} Parsed verification data or null
 */
function parseVerifyResponse(response) {
    try {
        // Remove code fences if present
        let cleaned = response
            .replace(/```json\s*/gi, "")
            .replace(/```\s*/g, "")
            .trim();

        // Try to find a JSON object in the response
        const objectMatch = cleaned.match(/\{[\s\S]*\}/);
        if (objectMatch) {
            return JSON.parse(objectMatch[0]);
        }

        // Try parsing the entire cleaned response as JSON
        return JSON.parse(cleaned);
    } catch (error) {
        console.error(
            "[VerifyController] Failed to parse AI response:",
            error.message
        );
        return null;
    }
}

/**
 * Clean and validate the verification data
 * @param {object} data - Raw parsed verification data
 * @returns {object} Cleaned verification data
 */
function cleanVerifyData(data) {
    // Ensure sources is an array
    let sources = Array.isArray(data.sources) ? data.sources : [];

    // Clean each source
    sources = sources.map((s) => ({
        title: s.title || "Unknown Source",
        url: s.url || "",
        domain: s.domain || extractDomain(s.url || ""),
        reliability: clampNumber(Number(s.reliability) || 5, 1, 10),
    }));

    // Ensure confidence is a valid percentage
    const confidence = clampNumber(Number(data.confidence) || 50, 0, 100);

    // Ensure consensus is a valid value
    const validConsensus = ["Strong", "Moderate", "Weak", "Mixed"];
    const consensus =
        validConsensus.includes(data.consensus)
            ? data.consensus
            : "Moderate";

    return {
        sources,
        confidence,
        consensus,
    };
}

/**
 * Extract domain name from a URL
 * @param {string} url
 * @returns {string}
 */
function extractDomain(url) {
    try {
        if (!url) return "";
        const parsed = new URL(url);
        return parsed.hostname.replace(/^www\./, "");
    } catch {
        return "";
    }
}

/**
 * Clamp a number between min and max
 * @param {number} num
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clampNumber(num, min, max) {
    return Math.min(Math.max(num, min), max);
}

module.exports = {
    handleVerify,
};