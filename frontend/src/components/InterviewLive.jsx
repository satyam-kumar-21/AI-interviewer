import React, { useState } from "react";
import axios from "axios";
import { useCamera } from "../hooks/useCamera";

function InterviewLive() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const videoRef = useCamera();

  const startInterview = async () => {
    const res = await axios.post("http://localhost:5000/api/interview/start", {
      topic: "React JS",
      difficulty: "medium",
    });
    setQuestion(res.data.question);
  };

  const submitAnswer = async () => {
    const res = await axios.post("http://localhost:5000/api/interview/analyze", {
      topic: "React JS",
      difficulty: "medium",
      question,
      answer,
    });
    setFeedback(res.data.feedback);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900 p-6">
      <h1 className="text-3xl font-bold mb-6">🎥 Real AI Interview</h1>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="rounded-xl shadow-md w-80 mb-6 border border-gray-300"
      />

      {question ? (
        <div className="w-full max-w-lg bg-white p-6 rounded-xl shadow-lg">
          <p className="text-lg font-semibold mb-4">{question}</p>
          <textarea
            className="w-full p-3 border rounded-lg mb-4"
            rows={4}
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button
            onClick={submitAnswer}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Submit Answer
          </button>
          {feedback && (
            <div className="mt-4 bg-gray-100 p-4 rounded-lg">
              <p>{feedback}</p>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={startInterview}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Start Interview
        </button>
      )}
    </div>
  );
}

export default InterviewLive;
