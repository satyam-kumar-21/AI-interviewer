import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Import your routes
import interviewRoutes from "./routes/interviewRoutes.js";
// Optional: keep gemini test routes if needed
import geminiRoutes from "./routes/geminiRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "AI Interview Backend Running 🚀" });
});

// Use interview routes
app.use("/api/interview", interviewRoutes);

// Optional: keep Gemini test routes
app.use("/api/gemini", geminiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));