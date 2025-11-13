import axios from "axios";

export const testGemini = async(req, res) => {
    try {
        const prompt = "Generate one simple JavaScript interview question.";

        const response = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
                contents: [{
                    parts: [
                        { text: prompt }
                    ]
                }]
            }, {
                headers: {
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                }
            }
        );

        if (response && response.data) {
            if (response.data.candidates && response.data.candidates.length > 0) {
                const candidate = response.data.candidates[0];
                if (candidate.content && candidate.content.parts && candidate.content.parts.length > 0) {
                    const text = candidate.content.parts[0].text;
                    res.json({ success: true, question: text });
                    return;
                } else {
                    res.json({ success: false, message: "Model returned invalid content structure." });
                    return;
                }
            } else {
                res.json({ success: false, message: "Model returned no candidates." });
                return;
            }
        } else {
            res.json({ success: false, message: "No response data from Gemini." });
            return;
        }

    } catch (error) {
        if (error.response && error.response.data) {
            console.error("Gemini API Error:", error.response.data);
        } else if (error.message) {
            console.error("Gemini API Error:", error.message);
        } else {
            console.error("Gemini API Error: Unknown error.");
        }
        res.status(500).json({ success: false, message: "Error connecting to Gemini." });
    }
};