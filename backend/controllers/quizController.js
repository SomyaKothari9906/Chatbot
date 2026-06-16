/**
 * SE ChatBot Pro — Quiz Controller
 * Handles POST /api/quiz/generate — AI quiz generation.
 * Uses Featherless AI to generate SE quiz questions.
 */

const { chatCompletion, validateApiKey } = require("../utils/apiClient");
const { getQuizSystemPrompt } = require("../utils/systemPrompt");
const { ApiError } = require("../middleware/errorHandler");

/**
 * POST /api/quiz/generate
 * Generates quiz questions on Software Engineering topics using AI.
 *
 * Request body:
 *   { topic: "SDLC", type: "mcq"|"truefalse"|"short", count: 5 }
 *
 * Response:
 *   {
 *     success: true,
 *     data: {
 *       questions: [
 *         {
 *           question: "Which phase comes first?",
 *           options: ["Design", "Planning", "Testing", "Deployment"],
 *           answer: "Planning",
 *           explanation: "Planning is the first phase..."
 *         }
 *       ]
 *     }
 *   }
 */
async function handleQuizGenerate(req, res, next) {
    try {
        // Validate API key
        const apiKeyStatus = validateApiKey();
        if (!apiKeyStatus.valid) {
            throw new ApiError(
                503,
                "AI service not configured. " + apiKeyStatus.message
            );
        }

        const { topic, type, count } = req.body;
        const questionCount = count || 5;

        // Build the quiz generation prompt
        const quizSystemPrompt = getQuizSystemPrompt(topic, type, questionCount);

        // Call AI to generate questions
        const messages = [
            {
                role: "system",
                content: quizSystemPrompt,
            },
            {
                role: "user",
                content: `Generate ${questionCount} ${type} questions about ${topic}. Return ONLY the JSON array.`,
            },
        ];

        const result = await chatCompletion(messages, {
            maxTokens: 4096,
            temperature: 0.7,
        });

        if (!result.success) {
            throw new ApiError(502, result.error);
        }

        // Extract the AI's response content
        const aiResponse =
            result.data?.choices?.[0]?.message?.content || "";

        // Parse the JSON response from the AI
        const questions = parseQuizResponse(aiResponse);

        if (!questions || questions.length === 0) {
            throw new ApiError(
                502,
                "Failed to generate quiz questions. The AI returned an invalid response."
            );
        }

        // Validate and clean up each question
        const cleanedQuestions = questions.map((q) => ({
            question: q.question || "Untitled question",
            options: Array.isArray(q.options) ? q.options : [],
            answer: q.answer || "No answer provided",
            explanation: q.explanation || "No explanation provided",
        }));

        res.json({
            success: true,
            data: {
                topic: topic,
                type: type,
                count: cleanedQuestions.length,
                questions: cleanedQuestions,
            },
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Parse the AI's quiz response into a structured array
 * Handles various response formats (with/without code fences, etc.)
 * @param {string} response - Raw AI response text
 * @returns {Array|null} Parsed questions array or null
 */
function parseQuizResponse(response) {
    try {
        // Try to extract JSON from the response
        // Remove code fences if present
        let cleaned = response
            .replace(/```json\s*/gi, "")
            .replace(/```\s*/g, "")
            .trim();

        // Try to find a JSON array in the response
        const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
        if (arrayMatch) {
            return JSON.parse(arrayMatch[0]);
        }

        // Try parsing the entire cleaned response as JSON
        return JSON.parse(cleaned);
    } catch (error) {
        console.error(
            "[QuizController] Failed to parse AI response:",
            error.message
        );
        return null;
    }
}

/**
 * POST /api/quiz/evaluate
 * Evaluates a short answer using AI.
 *
 * Request body:
 *   { question: "...", answer: "...", correctAnswer: "..." }
 *
 * Response:
 *   {
 *     success: true,
 *     data: {
 *       correct: true/false,
 *       feedback: "...",
 *       score: 1 or 0
 *     }
 *   }
 */
async function handleQuizEvaluate(req, res, next) {
    try {
        const apiKeyStatus = validateApiKey();
        if (!apiKeyStatus.valid) {
            throw new ApiError(
                503,
                "AI service not configured. " + apiKeyStatus.message
            );
        }

        const { question, answer, correctAnswer } = req.body;

        const evaluatePrompt = `
You are a quiz evaluator for Software Engineering questions.

Question: ${question}
Student Answer: ${answer}
Correct Answer: ${correctAnswer}

Evaluate if the student's answer is correct or partially correct.
Return ONLY a JSON object in this format:
{
  "correct": true or false,
  "feedback": "Brief feedback explaining why the answer is correct or incorrect",
  "score": 1 or 0
}

Return ONLY the JSON object, no additional text or code fences.
        `.trim();

        const messages = [
            { role: "system", content: "You are a quiz evaluation assistant." },
            { role: "user", content: evaluatePrompt },
        ];

        const result = await chatCompletion(messages, {
            maxTokens: 512,
            temperature: 0.3,
        });

        if (!result.success) {
            throw new ApiError(502, result.error);
        }

        const aiResponse =
            result.data?.choices?.[0]?.message?.content || "";

        // Parse evaluation result
        try {
            let cleaned = aiResponse
                .replace(/```json\s*/gi, "")
                .replace(/```\s*/g, "")
                .trim();

            const objectMatch = cleaned.match(/\{[\s\S]*\}/);
            const evaluation = JSON.parse(
                objectMatch ? objectMatch[0] : cleaned
            );

            res.json({
                success: true,
                data: {
                    correct: Boolean(evaluation.correct),
                    feedback: evaluation.feedback || "No feedback available",
                    score: Number(evaluation.score) || 0,
                },
            });
        } catch {
            // If parsing fails, return a default evaluation
            res.json({
                success: true,
                data: {
                    correct: false,
                    feedback:
                        "Could not evaluate the answer automatically. Please review manually.",
                    score: 0,
                },
            });
        }
    } catch (error) {
        next(error);
    }
}

module.exports = {
    handleQuizGenerate,
    handleQuizEvaluate,
};