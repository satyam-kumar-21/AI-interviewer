import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { startInterviewAPI } from "../api"; // fetches next question
import { analyzeAnswerAPI } from "../api"; // used on Analyze page

function InterviewSession() {
  const location = useLocation();
  const navigate = useNavigate();

  // values from previous page
  const { sessionId, topic, medium, time, difficulty, nextQuestion } = location.state;

  const [currentQuestion, setCurrentQuestion] = useState(nextQuestion);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [remainingTime, setRemainingTime] = useState(parseInt(time) * 60);
  const [loading, setLoading] = useState(false);

  // 🧹 Clean up question text
  const cleanQuestion = (text) => {
    if (!text) return "";
    return text
      .replace(/Here'?s.*?:\s*/i, "")
      .replace(/[*_`>~]/g, "")
      .trim();
  };

  // ⏱ Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          alert("⏰ Time is up! Ending the interview.");
          handleEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 🧠 Next question handler
  const handleNext = async () => {
  if (!answer.trim()) {
    alert("Please write your answer before moving to the next question.");
    return;
  }

  setLoading(true);

  // store the current Q&A
  const updatedAnswers = [...answers, { question: currentQuestion, answer }];
  setAnswers(updatedAnswers);

  try {
    // ✅ include topic so backend keeps same subject
    const payload = {
      sessionId: sessionId,
      question: currentQuestion,
      answer: answer,
      medium: medium,
      difficulty: difficulty,
      topic: topic, // ← this was missing before
    };

    const result = await startInterviewAPI(payload);

    if (result && result.success === true && result.nextQuestion) {
      // move to next question
      setCurrentQuestion(result.nextQuestion);
      setAnswer("");
    } else {
      alert("✅ Interview completed!");
      handleEnd(updatedAnswers);
    }
  } catch (error) {
    console.error("Error fetching next question:", error);
    alert("Something went wrong while fetching the next question.");
    handleEnd(updatedAnswers);
  } finally {
    setLoading(false);
  }
};


  // 🏁 End interview
  const handleEnd = (finalAnswers = answers) => {
    // if user typed last answer but didn’t click next yet
    if (answer.trim()) {
      finalAnswers = [...finalAnswers, { question: currentQuestion, answer }];
    }

    navigate("/analyze", {
      state: {
        sessionId,
        topic,
        answers: finalAnswers,
        difficulty,
        medium,
      },
    });
  };

  // 🕒 Format time display
  const formattedTime = `${Math.floor(remainingTime / 60)
    .toString()
    .padStart(2, "0")}:${(remainingTime % 60).toString().padStart(2, "0")}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white">
      <div className="bg-white text-black rounded-3xl shadow-2xl p-8 w-full max-w-3xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-purple-700">
            ⏱ Time Left: {formattedTime}
          </h2>
          <p className="text-gray-600">
            Topic: <span className="font-medium">{topic}</span>
          </p>
        </div>

        {/* Question */}
        <h3 className="text-xl font-bold mb-3">Question:</h3>
        <p className="text-gray-800 mb-4">{cleanQuestion(currentQuestion)}</p>

        {/* Answer Box */}
        <textarea
          placeholder="Write your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-400 mb-4"
          rows={5}
        />

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleNext}
            disabled={loading}
            className={`flex-1 py-3 rounded-lg font-semibold text-white ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Loading..." : "Next Question →"}
          </button>

          <button
            onClick={() => handleEnd()}
            className="flex-1 py-3 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white"
          >
            End Interview
          </button>
        </div>
      </div>
    </div>
  );
}

export default InterviewSession;
