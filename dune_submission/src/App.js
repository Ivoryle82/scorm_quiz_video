import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import VideoPlayer from './components/VideoPlayer';
import Quiz from './components/Quiz';

function HomePage() {
  const [videoCompleted, setVideoCompleted] = useState(false);
  const navigate = useNavigate();
  const sessionStartRef = useRef(null);

  useEffect(() => {
    sessionStartRef.current = Date.now(); // Start session here when video starts
  }, []);

  const handleVideoComplete = () => {
    setVideoCompleted(true);
  };

  const goToQuiz = () => {
    navigate('/quiz', { state: { sessionStart: sessionStartRef.current } });
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Learn about password security</h1>

      <VideoPlayer onComplete={handleVideoComplete} />

      <button
        onClick={goToQuiz}
        disabled={!videoCompleted}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: videoCompleted ? '#88e600' : '#ccc',
          color: '#fff',
          cursor: videoCompleted ? 'pointer' : 'not-allowed'
        }}
      >
        Take the Quiz
      </button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </Router>
  );
}

export default App;
