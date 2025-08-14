import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Quiz = () => {
  const { category } = useParams();
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      const res = await axios.get(`http://localhost:1000/questions/${category}`);
      setQuestions(res.data);
    };
    fetchQuestions();
  }, [category]);

  const handleAnswerOptionClick = (option) => {
    let updatedCorrect = correctAnswers;
    let updatedWrong = wrongAnswers;

    if (option === questions[currentQuestion].answer) {
      updatedCorrect++;
      setCorrectAnswers(updatedCorrect);
      setScore(score + 1);
    } else {
      updatedWrong++;
      setWrongAnswers(updatedWrong);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
      saveProgress(updatedCorrect, updatedWrong);
    }
  };

  const saveProgress = async (finalCorrect, finalWrong) => {
    const token = localStorage.getItem('token');
    await axios.post(
      'http://localhost:1000/save-progress',
      {
        category,
        correctAnswers: finalCorrect,
        wrongAnswers: finalWrong,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    navigate('/');
  };

  return (
    <div className="quiz-container">
      {showResult ? (
        <div className="result-section">
          <h1>Your Score: {score}</h1>
          <button className="restart-button" onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="question-section">
          {questions.length > 0 && (
            <>
              <h1 className="question-text">{questions[currentQuestion].question}</h1>
              <div className="options-container">
                {questions[currentQuestion].options.map((option, index) => (
                  <button key={index} className="option-button" onClick={() => handleAnswerOptionClick(option)}>
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;
