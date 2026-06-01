"use client"
import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/gryffindorQwizz.css';
import useSound from 'use-sound';

const questions= [
  {
    "id": 1,
    "question": "Who said: 'It takes a great deal of bravery to stand up to our enemies, but just as much to stand up to our friends'?",
    "options": ["Harry Potter", "Albus Dumbledore", "Minerva McGonagall", "Remus Lupin"],
    "answer": "Albus Dumbledore",
    "context": "Said at the end-of-term feast in Philosopher's Stone when awarding Neville Longbottom the winning house points."
  },
  {
    "id": 2,
    "question": "Which Gryffindor confidently stated: 'I've always wanted to use that spell'?",
    "options": ["Hermione Granger", "Ron Weasley", "Minerva McGonagall", "Ginny Weasley"],
    "answer": "Minerva McGonagall",
    "context": "Said in Deathly Hallows: Part 2 after casting 'Piertotum Locomotor' to animate the Hogwarts statues."
  },
  {
    "id": 3,
    "question": "Who famously yelled: 'I'll fight you! I don't care if I'm in Gryffindor, I'll fight you!'?",
    "options": ["Neville Longbottom", "Seamus Finnigan", "Harry Potter", "Ron Weasley"],
    "answer": "Neville Longbottom",
    "context": "Said to Malfoy, Crabbe, and Goyle during a Quidditch match in the Philosopher's Stone book/deleted film scene."
  },
  {
    "id": 4,
    "question": "Who told Harry: 'The world isn't split into good people and Death Eaters. We've all got both light and dark inside us'?",
    "options": ["Albus Dumbledore", "Sirius Black", "Remus Lupin", "Rubeus Hagrid"],
    "answer": "Sirius Black",
    "context": "Said in Order of the Phoenix while looking at the Black family tree tapestry."
  },
  {
    "id": 5,
    "question": "Which brave soul declared: 'We've all got it in us. If we can do it, anyone can'?",
    "options": ["Fred Weasley", "George Weasley", "Harry Potter", "Ginny Weasley"],
    "answer": "Fred Weasley",
    "context": "Said during the first Dumbledore's Army meeting in the Hog's Head."
  },
  {
    "id": 6,
    "question": "Who told the Golden Trio: 'Books! And cleverness! There are more important things — friendship and bravery...'?",
    "options": ["Albus Dumbledore", "Hermione Granger", "Lily Potter", "Remus Lupin"],
    "answer": "Hermione Granger",
    "context": "Said right before Harry goes through the fire to face Quirrell/Voldemort in the first film."
  },
  {
    "id": 7,
    "question": "Who famously said: 'You're a wizard, Harry'?",
    "options": ["Albus Dumbledore", "Rubeus Hagrid", "Sirius Black", "Vernon Dursley"],
    "answer": "Rubeus Hagrid",
    "context": "The iconic Gryffindor gamekeeper introducing Harry to his true heritage in the Hut-on-the-Rock."
  },
  {
    "id": 8,
    "question": "Who stood up to the entire Great Hall and Voldemort saying: 'People die every day! Friends, family... Yeah, we lost Harry tonight. But he's still with us. In here.'?",
    "options": ["Harry Potter", "Ron Weasley", "Neville Longbottom", "Hermione Granger"],
    "answer": "Neville Longbottom",
    "context": "Said during his famous final stand speech in Deathly Hallows: Part 2."
  },
  {
    "id": 9,
    "question": "Which legendary Gryffindor said: 'It is our choices, Harry, that show what we truly are, far more than our abilities'?",
    "options": ["Sirius Black", "Remus Lupin", "Albus Dumbledore", "Minerva McGonagall"],
    "answer": "Albus Dumbledore",
    "context": "Said in the Headmaster's office at the end of Chamber of Secrets after Harry worries about being similar to Voldemort."
  },
  {
    "id": 10,
    "question": "Who nervously said: 'Not Gryffindor, not Gryffindor', prompting the Sorting Hat to take his choice into account?",
    "options": ["Ron Weasley", "Harry Potter", "Neville Longbottom", "Albus Potter"],
    "answer": "Harry Potter",
    "context": "Said during his sorting ceremony in his first year, which ultimately put him into Gryffindor."
  }
]

const HarryPotterQuiz = () => {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showContext, setShowContext] = useState(false);
  
   const [playCorrect] = useSound("/sounds/Gcorrect.mp3");
   const [playWrong] = useSound("/sounds/Gwrong.mp3");



  // Shuffle questions on mount
  useEffect(() => {
    const shuffleArray = (array) => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };
    setShuffledQuestions(shuffleArray(questions));
  }, [questions]);


const handleAnswerSelect = (option) => {
  if (isAnswered) return;

  setSelectedAnswer(option);
  setIsAnswered(true);

  const correctAnswer = shuffledQuestions[currentQuestionIndex]?.answer;

  if (option === correctAnswer) {
    setScore((prev) => prev + 1);

    playCorrect();
  } else {
    playWrong();
  }

  setTimeout(() => setShowContext(true), 800);
};

  const handleNextQuestion = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setShowContext(false);
    } else {
      setShowResult(true);
    }
  };

const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

const restartQuiz = () => {
  setShuffledQuestions(shuffleArray(questions));

  setCurrentQuestionIndex(0);
  setScore(0);
  setShowResult(false);
  setSelectedAnswer(null);
  setIsAnswered(false);
  setShowContext(false);
};

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + (showResult ? 1 : 0)) / shuffledQuestions.length) * 100;

  // Loading state
  if (shuffledQuestions.length === 0) {
    return (
      <div className="quiz-container d-flex justify-content-center align-items-center min-vh-100">

        <div className="text-center">
          <div className="spinner-border text-warning mb-3" role="status"></div>
          <p className="text-light">Summoning questions with magic...</p>
        </div>
      </div>
    );
  }

  // Result Screen
  if (showResult) {
    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    let houseMessage = "";
    let houseColor = "";
    
    if (percentage >= 90) {
      houseMessage = "🦁 Gryffindor would be proud!";
      houseColor = "#740001";
    } else if (percentage >= 70) {
      houseMessage = "✨ Excellent magical knowledge!";
      houseColor = "#1a2b4c";
    } else if (percentage >= 50) {
      houseMessage = "🪄 Good effort, young wizard!";
      houseColor = "#2d5016";
    } else {
      houseMessage = "📚 Time for more studying at the library!";
      houseColor = "#8B4513";
    }

    return (
      <div className="quiz-container">

        <div className="result-card">
          <h2 className="result-title glow-text">Quiz Complete!</h2>
          
          <div className="score-display mb-4">
            <div className="score-circle" style={{ borderColor: houseColor }}>
              <span className="score-number">{score}</span>
              <span className="score-total">/ {shuffledQuestions.length}</span>
            </div>
            <p className="percentage-text">{percentage}% Correct</p>
          </div>
          
          <p className="house-message" style={{ color: houseColor }}>
            {houseMessage}
          </p>
          
          <div className="mt-4">
            <button 
              className="btn btn-magic btn-lg"
              onClick={restartQuiz}
            >
              🔄 Cast Again
            </button>
          </div>
          
          <div className="confetti">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="confetti-piece"
                style={{ 
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  backgroundColor: ['#d4af37', '#740001', '#1a2b4c', '#2d5016'][Math.floor(Math.random() * 4)]
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
   <h1 className='title text-center'>Test Your House Knowlege</h1>
        <div className="progress-container">
          <div 
            className="progress-bar magic-progress" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="score-badge">
          ⚡ Score: {score}/{shuffledQuestions.length}
        </div>
      </div>

      <div className="question-card">
        <div className="corner tl"></div>
        <div className="corner tr"></div>
        <div className="corner bl"></div>
        <div className="corner br"></div>
        
        <div className="question-number">
          Question {currentQuestionIndex + 1} of {shuffledQuestions.length}
        </div>
        
        <h3 className="question-text text-warning">{currentQuestion?.question}</h3>
        
        <div className="options-grid">
          {currentQuestion?.options.map((option, index) => {
            const isCorrect = option === currentQuestion.answer;
            const isSelected = option === selectedAnswer;
            
            let optionClass = "option-btn";
            if (isAnswered) {
              if (isCorrect) optionClass += " option-correct";
              else if (isSelected && !isCorrect) optionClass += " option-wrong";
            }
            
            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleAnswerSelect(option)}
                disabled={isAnswered}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            );
          })}
        </div>
        
        {showContext && (
          <div className="context-section fade-in">
            <div className="context-badge">📜 Context</div>
            <p className="context-text">{currentQuestion?.context}</p>
          </div>
        )}
        
        {isAnswered && (
          <div className="next-btn-container fade-in">
            <button 
              className="btn btn-magic"
              onClick={handleNextQuestion}
            >
              {currentQuestionIndex < shuffledQuestions.length - 1 ? 'Next Spell →' : 'See Results ✨'}
            </button>
          </div>
        )}
      </div>
      
      {/* Floating magical particles */}
      <div className="magical-particles">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{ 
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HarryPotterQuiz;