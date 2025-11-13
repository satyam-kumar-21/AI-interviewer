import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import InterviewSession from "./components/InterviewSession";
import InterviewDetailsTopic from "./components/InterviewDetailsTopic";
import InterviewAnylize from "./components/InterviewAnylize";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/interview-details" element={<InterviewDetailsTopic />} />
        <Route path="/session" element={<InterviewSession />} />
        <Route path="/analyze" element={<InterviewAnylize />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
