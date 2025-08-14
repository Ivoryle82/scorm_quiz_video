import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initSCORM, SCORM } from '../scorm';
import './quiz.css';

const QUESTIONS = [
  {
    question: "How does a weak password create vulnerabilities?",
    choices: ["Providing easy access", "Create data breaches", "Weaker protection", "Duplicated password"],
    correctAnswers: ["Providing easy access", "Create data breaches"]
  },
  {
    question: "What are some threat actors?",
    choices: ["Phishing", "Social engineering", "Hackers", "Government"],
    correctAnswers: ["Phishing", "Social engineering"]
  },
  {
    question: "What are good password practices?",
    choices: ["Long password", "Unique", "Use a password manager", "Stored in open spaces"],
    correctAnswers: ["Long password", "Unique", "Use a password manager"]
  },
  {
    question: "How often should you change passwords?",
    choices: ["Never", "Every year", "Every 3-6 months", "Every 10 years"],
    correctAnswers: ["Every 3-6 months"]
  },
  {
    question: "Does MFA increase security?",
    choices: ["True", "False"],
    correctAnswers: ["True"]
  }
];

const formatSCORMTime = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `PT${hours}H${minutes}M${seconds}S`;
};

const Quiz = () => {
  const location = useLocation();
  const sessionStart = location.state?.sessionStart || Date.now();

  const [activeQuestion, setActiveQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState({ score: 0, correctAnswers: 0, wrongAnswers: 0 });
  const [sessionTime, setSessionTime] = useState(0);

  const scormInitializedRef = useRef(false);
  const { question, choices } = QUESTIONS[activeQuestion];

  // Initialize SCORM once
  useEffect(() => {
    const scormResult = initSCORM();
    if (scormResult?.success) {
      scormInitializedRef.current = true;
      console.log("SCORM initialized successfully");
    } else {
      console.warn("SCORM initialization failed");
    }
  }, []);

  const updateSCORM = (score, timeInSeconds) => {
    if (scormInitializedRef.current && SCORM) {
      const percent = score / QUESTIONS.length;
      SCORM.set("cmi.score.raw", score);
      SCORM.set("cmi.score.scaled", percent);
      SCORM.set("cmi.success_status", percent >= 0.8 ? "passed" : "failed");
      SCORM.set("cmi.completion_status", "completed");
      SCORM.set("cmi.session_time", formatSCORMTime(timeInSeconds));
      SCORM.save();
      SCORM.quit();
      console.log("SCORM updated and quit with score, should only be triggered once:", score);
    }
  };

  const onAnswerSelected = (answer) => {
    setSelectedAnswers(prev =>
      prev.includes(answer) ? prev.filter(a => a !== answer) : [...prev, answer]
    );
  };

  const onClickNext = () => {
    const currentQuestion = QUESTIONS[activeQuestion];
    const isCorrect =
      selectedAnswers.length === currentQuestion.correctAnswers.length &&
      selectedAnswers.every(ans => currentQuestion.correctAnswers.includes(ans));

    const updatedScore = isCorrect ? result.score + 1 : result.score;

    setResult(prev =>
      isCorrect
        ? { ...prev, score: prev.score + 1, correctAnswers: prev.correctAnswers + 1 }
        : { ...prev, wrongAnswers: prev.wrongAnswers + 1 }
    );

    if (activeQuestion < QUESTIONS.length - 1) {
      setActiveQuestion(prev => prev + 1);
      setSelectedAnswers([]);
    } else {
      const totalSeconds = Math.floor((Date.now() - sessionStart) / 1000);
      setSessionTime(totalSeconds);
      setShowResult(true);

      // Update SCORM with final correct score
      updateSCORM(updatedScore, totalSeconds);
    }
  };

  const addLeadingZero = (n) => (n > 9 ? n : `0${n}`);

  return (
    <div className='quiz-screen'>
      <div className="quiz-container">
        {!showResult ? (
          <>
            <div>
              <span className="active-question-no">{addLeadingZero(activeQuestion + 1)}</span>
              <span className="total-question">/{addLeadingZero(QUESTIONS.length)}</span>
            </div>
            <h2>{question}</h2>
            <ul>
              {choices.map((answer) => (
                <li
                  key={answer}
                  onClick={() => onAnswerSelected(answer)}
                  className={selectedAnswers.includes(answer) ? 'selected-answer' : ''}
                >
                  {answer}
                </li>
              ))}
            </ul>
            <div className="flex-right">
              <button onClick={onClickNext} disabled={selectedAnswers.length === 0}>
                {activeQuestion === QUESTIONS.length - 1 ? 'Finish' : 'Next'}
              </button>
            </div>
          </>
        ) : (
          <div className="result">
            <h3>Result</h3>
            <p>Total Questions: <span>{QUESTIONS.length}</span></p>
            <p>Total Score: <span>{Math.round((result.score / QUESTIONS.length) * 100)}%</span></p>
            <p>Correct Answers: <span>{result.correctAnswers}</span></p>
            <p>Wrong Answers: <span>{result.wrongAnswers}</span></p>
            <p>
              Session Time: <span>
                {Math.floor(sessionTime / 3600)}h 
                {Math.floor((sessionTime % 3600) / 60)}m 
                {sessionTime % 60}s 
              </span>
            </p>
            <p>
              {Math.round((result.score / QUESTIONS.length) * 100) >= 80
                ? "Congratulations! You passed this module."
                : "You didn’t pass. Please take the test again."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
