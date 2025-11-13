import React from "react";
import { useNavigate } from "react-router-dom";
import ThemeSwitcher from "../components/ThemeSwitcher";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gradient-to-b dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-white transition-colors duration-500 px-4">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-4">
        <h1 className="text-2xl font-bold tracking-wide">AI Interviewer</h1>

        <div className="flex items-center gap-4">
          <ThemeSwitcher />
          <button
            onClick={() => navigate("/interview-details")}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold text-white"
          >
            Start Interview
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div className="text-center mt-20">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Practice Interviews with <span className="text-blue-500">AI</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg mb-10">
          Get instant feedback, improve communication, and prepare confidently for real interviews.
        </p>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/interview-details")}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-lg font-semibold text-white"
          >
            Start Now
          </button>
          <button
            onClick={() => navigate("/about")}
            className="border border-gray-400 dark:border-gray-500 hover:border-blue-500 px-6 py-3 rounded-xl text-lg font-semibold"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} AI Interviewer. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
