import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { analyzeAnswerAPI } from "../api";

function InterviewAnalyze() {
  const location = useLocation();
  const { answers, sessionId, topic, medium, difficulty } = location.state || {};

  const [analysis, setAnalysis] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    async function getAnalysis() {
      if (!answers || answers.length === 0) {
        setAnalysis({ feedback: "No answers available for analysis." });
        return;
      }

      setLoading(true);
      try {
        const data = {
          sessionId,
          topic,
          difficulty,
          medium,
          responses: answers,
        };

        const result = await analyzeAnswerAPI(data);
        if (result && result.success === true) {
          setAnalysis(result);
        } else {
          setAnalysis({ feedback: "Unable to analyze answers. Try again later." });
        }
      } catch (error) {
        console.error("Error during analysis:", error);
        setAnalysis({ feedback: "An error occurred while analyzing." });
      } finally {
        setLoading(false);
      }
    }

    getAnalysis();
  }, [answers]);

  async function handleSuggestions() {
    setShowSuggestions(true);
    setLoading(true);

    try {
      const data = {
        sessionId,
        topic,
        difficulty,
        medium,
        responses: answers,
        type: "suggestions",
      };

      const result = await analyzeAnswerAPI(data);
      if (result && result.success === true) {
        setSuggestions(result.suggestions || "No suggestions available.");
      } else {
        setSuggestions("Failed to load suggestions.");
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setSuggestions("Error occurred while fetching suggestions.");
    } finally {
      setLoading(false);
    }
  }

  // Format feedback/suggestions line by line (removes ** and separates numbered points)
  const formatLines = (text) => {
    if (!text) return "";
    return text
      .split(/\n|\r|(?=\d+\.)/)
      .filter((line) => line.trim() !== "")
      .map((line, i) => (
        <p key={i} className="mb-1 text-gray-700">
          {line.trim().replace(/\*\*/g, "")}
        </p>
      ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold text-gray-600">
        Processing...
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">
        No analysis data available.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 p-8 bg-white shadow-lg rounded-2xl border border-green-200">
      <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
        Interview Analysis Summary
      </h1>

      {/* Feedback Section */}
      <div className="bg-green-50 p-5 rounded-xl mb-6 border border-green-300">
        <h2 className="text-xl font-semibold mb-3 text-gray-800">
          Overall Feedback:
        </h2>
        <div className="space-y-2">{formatLines(analysis.feedback)}</div>
      </div>

      {/* Score Section */}
      {analysis.score && (
        <div className="flex justify-center mb-6">
          <div className="text-center bg-white border-2 border-red-300 rounded-xl px-6 py-4 shadow-sm">
            <p className="text-gray-700 text-lg font-medium">Your Score</p>
            <p className="text-4xl font-bold text-red-600">{analysis.score}/100</p>
          </div>
        </div>
      )}

      {/* Suggestion Button */}
      {!showSuggestions && (
        <div className="flex justify-center">
          <button
            onClick={handleSuggestions}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            View Improvement Suggestions
          </button>
        </div>
      )}

      {/* Suggestions Section */}
      {showSuggestions && (
        <div className="bg-red-50 mt-8 p-5 rounded-xl border border-red-300">
          <h2 className="text-xl font-semibold mb-3 text-gray-800">
            Improvement Suggestions:
          </h2>
          <div className="space-y-2">{formatLines(suggestions)}</div>
        </div>
      )}
    </div>
  );
}

export default InterviewAnalyze;
