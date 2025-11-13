import mongoose from "mongoose";

const InterviewSchema = new mongoose.Schema({
    sessionId: String,
    topic: String,
    medium: String,
    difficulty: String,
    time: String,
    feedback: String,
    responses: [{
        question: String,
        answer: String,
    }, ],
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Interview", InterviewSchema);