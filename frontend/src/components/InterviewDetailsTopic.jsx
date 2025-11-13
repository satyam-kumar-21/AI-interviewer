import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { startInterviewAPI } from "../api";

function InterviewDetailsTopic () {
  const [topic, setTopic] = useState("");
  const [medium, setMedium] = useState("English");
  const [difficulty, setDifficulty] = useState("Easy");
  const [time, setTime] = useState("5 min");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleStart = async () => {
    if (!topic) {
      alert("Please enter or select a topic!");
      return;
    }

    setLoading(true);

    const payload = { topic, medium, difficulty, time };
    const result = await startInterviewAPI(payload);

    setTimeout(() => {
      setLoading(false);
      if (result.success) {
        navigate("/session", {
          state: {
            sessionId: result.sessionId,
            topic,
            medium,
            difficulty,
            time,
            nextQuestion: result.nextQuestion
          }
        });
      } else {
        alert("Error starting interview: " + (result.error?.message || result.error));
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 p-6">
      {loading ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="flex flex-col items-center justify-center text-white">
          <div className="loader mb-4"></div>
          <p className="text-xl font-semibold">Processing your interview...</p>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ y: 50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl">
          <h1 className="text-3xl font-bold mb-6 text-center text-gradient">🎯 AI Interview Setup</h1>

          <div className="mb-4">
            <label className="font-semibold mb-1 block">Topic</label>
            <input 
              type="text"
              placeholder="React JS, DBMS, DSA..."
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="font-semibold mb-1 block">Medium</label>
            <div className="flex gap-3">
              {["English", "Hindi", "Hinglish"].map(m => (
                <button
                  key={m}
                  onClick={() => setMedium(m)}
                  className={`px-4 py-2 rounded-lg border ${medium===m ? 'bg-purple-600 text-white' : 'border-gray-300'}`}
                >{m}</button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="font-semibold mb-1 block">Difficulty</label>
            <div className="flex gap-3">
              {["Easy", "Medium", "Hard"].map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-4 py-2 rounded-lg border ${difficulty===d ? 'bg-green-600 text-white' : 'border-gray-300'}`}
                >{d}</button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="font-semibold mb-1 block">Time</label>
            <div className="flex gap-3">
              {["5 min","10 min","15 min"].map(t => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`px-4 py-2 rounded-lg border ${time===t ? 'bg-blue-600 text-white' : 'border-gray-300'}`}
                >{t}</button>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 rounded-xl text-white font-semibold"
          >
            🚀 Start Interview
          </motion.button>
        </motion.div>
      )}

      <style>{`
        .loader {
          border: 6px solid #f3f3f3;
          border-top: 6px solid #fff;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .text-gradient { background: linear-gradient(90deg, #7F00FF, #E100FF); -webkit-background-clip: text; color: transparent; }
      `}</style>
    </div>
  );
};


export default InterviewDetailsTopic;
