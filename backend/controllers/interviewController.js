import axios from "axios";
import Interview from "../models/Interview.js";
import { v4 as uuidv4 } from "uuid";

// -------------------- START INTERVIEW --------------------
export const startInterview = async(req, res) => {
    try {
        const { sessionId, topic, time, question, answer, medium, difficulty } = req.body;

        let currentSessionId = sessionId;
        if (!currentSessionId) {
            currentSessionId = uuidv4();
        }

        // Save previous question & answer if provided
        if (question && answer) {
            const feedbackResponse = await axios.post(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
                    contents: [{
                        parts: [{
                            text: `Question: ${question}\nAnswer: ${answer}\nMedium: ${medium}\nDifficulty: ${difficulty || "Medium"}\nProvide short feedback and rating out of 10.`
                        }]
                    }]
                }, {
                    headers: {
                        "x-goog-api-key": process.env.GEMINI_API_KEY
                    }
                }
            );

            let feedback = "";
            if (feedbackResponse && feedbackResponse.data) {
                if (feedbackResponse.data.candidates && feedbackResponse.data.candidates.length > 0) {
                    const candidate = feedbackResponse.data.candidates[0];
                    if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
                        feedback = candidate.content.parts[0].text;
                    } else {
                        feedback = "Model returned invalid content structure.";
                    }
                } else {
                    feedback = "Model returned no candidates.";
                }
            } else {
                feedback = "No response data from Gemini.";
            }

            const newInterview = new Interview({
                sessionId: currentSessionId,
                topic,
                time,
                question,
                answer,
                feedback,
                medium,
                difficulty: difficulty || "Medium",
                createdAt: new Date()
            });

            await newInterview.save();
        }

        // Generate next question
        const questionPrompt = `Generate one ${difficulty || "Medium"} level interview question on "${topic}" in ${medium} for a student.`;

        const nextQuestionResponse = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
                contents: [{
                    parts: [{
                        text: questionPrompt
                    }]
                }]
            }, {
                headers: {
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                }
            }
        );

        let nextQuestion = "";
        if (nextQuestionResponse && nextQuestionResponse.data) {
            if (nextQuestionResponse.data.candidates && nextQuestionResponse.data.candidates.length > 0) {
                const candidate = nextQuestionResponse.data.candidates[0];
                if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
                    nextQuestion = candidate.content.parts[0].text;
                } else {
                    nextQuestion = "Model returned invalid content structure.";
                }
            } else {
                nextQuestion = "Model returned no candidates.";
            }
        } else {
            nextQuestion = "No response data from Gemini.";
        }

        res.status(200).json({
            success: true,
            sessionId: currentSessionId,
            nextQuestion: nextQuestion
        });

    } catch (error) {
        if (error.response && error.response.data) {
            console.error("Gemini API Error in startInterview:", error.response.data);
            res.status(500).json({ error: error.response.data });
        } else if (error.message) {
            console.error("Gemini API Error in startInterview:", error.message);
            res.status(500).json({ error: error.message });
        } else {
            console.error("Gemini API Error in startInterview: Unknown error.");
            res.status(500).json({ error: "Unknown error occurred" });
        }
    }
};

// -------------------- ANALYZE ANSWER --------------------

// -------------------- FINAL ANALYZE ANSWERS --------------------


export const analyzeAnswer = async(req, res) => {
    try {
        const { responses, type } = req.body; // frontend sends this
        console.log("Data: ", req.body);

        if (!responses || responses.length === 0) {
            res.status(400).json({
                success: false,
                message: "No responses provided for analysis.",
            });
            return;
        }

        // Combine all answers
        const formattedResponses = responses
            .map((r, i) => {
                return (
                    "Q" + (i + 1) + ": " + r.question + "\nA" + (i + 1) + ": " + r.answer + "\n"
                );
            })
            .join("\n");

        let prompt = "";
        if (type === "suggestions") {
            prompt =
                "Based on the following interview answers, give short improvement suggestions (under 100 words) about how the user can perform better next time:\n\n" +
                formattedResponses;
        } else {
            prompt =
                "Analyze the following interview answers and provide:\n" +
                "1. A short overall feedback summary (under 100 words)\n" +
                "2. A realistic score out of 100 based on overall performance\n\n" +
                formattedResponses;
        }

        console.log("Prompt:", prompt);

        // Send request to Gemini API
        const aiResponse = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
                contents: [{ parts: [{ text: prompt }] }],
            }, {
                headers: {
                    "x-goog-api-key": process.env.GEMINI_API_KEY,
                },
            }
        );

        let textOutput = "";

        if (
            aiResponse &&
            aiResponse.data &&
            aiResponse.data.candidates &&
            aiResponse.data.candidates[0] &&
            aiResponse.data.candidates[0].content &&
            aiResponse.data.candidates[0].content.parts &&
            aiResponse.data.candidates[0].content.parts[0] &&
            aiResponse.data.candidates[0].content.parts[0].text
        ) {
            textOutput = aiResponse.data.candidates[0].content.parts[0].text;
        } else {
            textOutput = "Model did not return a valid response.";
        }

        if (type === "suggestions") {
            res.status(200).json({
                success: true,
                suggestions: textOutput,
            });
        } else {
            // Extract score if Gemini provides it (e.g., “Score: 85/100”)
            let scoreValue = null;
            const match = textOutput.match(/(\d{1,3})\s*\/?\s*100/);
            if (match && match[1]) {
                scoreValue = parseInt(match[1]);
            }

            res.status(200).json({
                success: true,
                feedback: textOutput,
                score: scoreValue ? scoreValue : null,
            });
        }
    } catch (error) {
        console.error("Gemini API Error in analyzeAnswer:", error.message);
        res.status(500).json({
            success: false,
            message: "Gemini API error",
            error: error.message,
        });
    }
};