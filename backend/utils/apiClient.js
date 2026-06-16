/**
 * SE ChatBot Pro — Featherless AI API Client
 * Wraps Axios calls to the Featherless AI API.
 * Provides centralized error handling and configuration.
 */

const axios = require("axios");

// Featherless AI API base URL
const FEATHERLESS_API_URL =
    process.env.FEATHERLESS_API_URL || "https://api.featherless.ai/v1";

// Default model (can be overridden by env)
const DEFAULT_MODEL =
    process.env.FEATHERLESS_MODEL || "meta-llama/Meta-Llama-3.1-8B-Instruct";

/**
 * Create a configured Axios instance for Featherless AI
 * @returns {import('axios').AxiosInstance}
 */
function createFeatherlessClient() {
    return axios.create({
        baseURL: FEATHERLESS_API_URL,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.FEATHERLESS_API_KEY}`,
        },
        timeout: 60000, // 60 seconds timeout
    });
}

/**
 * Call the Featherless AI chat completions endpoint
 * @param {Array<{role: string, content: string}>} messages - Conversation messages
 * @param {object} options - Optional overrides
 * @param {string} options.model - Model to use (default: from env)
 * @param {number} options.maxTokens - Max tokens for response (default: 2048)
 * @param {number} options.temperature - Temperature (default: 0.7)
 * @returns {Promise<{success: boolean, data: object, error: string|null}>}
 */
async function chatCompletion(messages, options = {}) {
    const client = createFeatherlessClient();
    const model = options.model || DEFAULT_MODEL;
    const maxTokens = options.maxTokens || 2048;
    const temperature = options.temperature || 0.7;

    try {
        const response = await client.post("/chat/completions", {
            model: model,
            messages: messages,
            max_tokens: maxTokens,
            temperature: temperature,
        });

        return {
            success: true,
            data: response.data,
            error: null,
        };
    } catch (error) {
        const errorMessage = getErrorMessage(error);
        return {
            success: false,
            data: null,
            error: errorMessage,
        };
    }
}

/**
 * Extract and format error details from an Axios error
 * @param {Error} error
 * @returns {string}
 */
function getErrorMessage(error) {
    if (error.response) {
        const status = error.response.status;
        const data = error.response.data;

        switch (status) {
            case 401:
                return "Invalid API key. Please check your Featherless API configuration.";
            case 429:
                return "API rate limit exceeded. Please try again in a moment.";
            case 400:
                return `Bad request: ${data?.error?.message || "Invalid request format."}`;
            case 404:
                return "API endpoint not found. Please check the API URL.";
            case 500:
                return "Featherless API server error. Please try again later.";
            case 503:
                return "Featherless API service unavailable. Please try again later.";
            default:
                return `API error (HTTP ${status}): ${data?.error?.message || "Unknown error."}`;
        }
    } else if (error.code === "ECONNABORTED") {
        return "Request timed out. The AI took too long to respond. Please try again.";
    } else if (error.code === "ENOTFOUND") {
        return "Could not connect to the AI service. Please check your internet connection.";
    } else {
        return `Unexpected error: ${error.message || "Unknown error occurred."}`;
    }
}

/**
 * Validate that the API key is configured
 * @returns {{valid: boolean, message: string}}
 */
function validateApiKey() {
    const apiKey = process.env.FEATHERLESS_API_KEY;
    if (!apiKey || apiKey === "your_featherless_api_key_here") {
        return {
            valid: false,
            message:
                "FEATHERLESS_API_KEY is not configured. Please set it in .env file.",
        };
    }
    return { valid: true, message: "API key is configured." };
}

module.exports = {
    chatCompletion,
    validateApiKey,
    createFeatherlessClient,
    getErrorMessage,
    FEATHERLESS_API_URL,
    DEFAULT_MODEL,
};