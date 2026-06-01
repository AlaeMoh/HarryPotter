"use client"
import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/ravenclawQuizz.css';
import useSound from 'use-sound';

const questions = [
  {
    "id": 1,
    "question": "Which eccentric Ravenclaw comforted Harry by saying: 'Things we lose have a way of coming back to us in the end, if not always in the way we expect'?",
    "options": ["Cho Chang", "Luna Lovegood", "Padma Patil", "Sybill Trelawney"],
    "answer": "Luna Lovegood",
    "context": "Said at the end of Order of the Phoenix while she and Harry are looking for her stolen belongings in the corridors."
  },
  {
    "id": 2,
    "question": "Which famous Ravenclaw wizarding Ollivander wandmaker stated: 'The wand chooses the wizard, Mr. Potter. It's not always clear why'?",
    "options": ["Garrick Ollivander", "Gregorovitch", "Gilderoy Lockhart", "Quirinus Quirrell"],
    "answer": "Garrick Ollivander",
    "context": "Said in Philosopher's Stone inside his dusty Diagon Alley shop while Harry is trying out different wands."
  },
  {
    "id": 3,
    "question": "Who confidently boasted to his classroom: 'Celebrity is as celebrity does, remember that'?",
    "options": ["Severus Snape", "Remus Lupin", "Gilderoy Lockhart", "Horace Slughorn"],
    "answer": "Gilderoy Lockhart",
    "context": "Said by the flamboyant Ravenclaw alumnus during a Defense Against the Dark Arts lesson in Chamber of Secrets."
  },
  {
    "id": 4,
    "question": "Which Ravenclaw student nervously suggested to Harry: 'If you want to talk to Helena, you’ll find her roaming the Ravenclaw tower. She's the Grey Lady'?",
    "options": ["Cho Chang", "Luna Lovegood", "Padma Patil", "Marietta Edgecombe"],
    "answer": "Cho Chang",
    "context": "Said in Deathly Hallows: Part 2 when the students are in the Room of Requirement trying to figure out where Rowena's diadem is hidden."
  },
  {
    "id": 5,
    "question": "What is the famous house philosophy inscribed on Rowena Ravenclaw's lost diadem?",
    "options": [
      "Wit beyond measure is man's greatest treasure.",
      "Bravery and courage stand above all else.",
      "Loyalty and truth lead to everlasting wisdom.",
      "Ambition and cleverness unlock true power."
    ],
    "answer": "Wit beyond measure is man's greatest treasure.",
    "context": "The central message etched onto the ancient artifact that Voldemort later converted into a Horcrux."
  },
  {
    "id": 6,
    "question": "Which Ravenclaw ghost admitted to Harry: 'I stole the diadem. I sought to make myself cleverer, more important than my mother'?",
    "options": ["The Grey Lady", "The Bloody Baron", "The Fat Friar", "Nearly Headless Nick"],
    "answer": "The Grey Lady",
    "context": "Revealed by Helena Ravenclaw (the Grey Lady) in Deathly Hallows: Part 2 when Harry confronts her in the towers during the Battle of Hogwarts."
  },
  {
    "id": 7,
    "question": "Who bluntly pointed out to Harry: 'You won't find any invisible creatures back there. They're called Wrackspurts. They float in through your ears and make your brain go fuzzy'?",
    "options": ["Sybill Trelawney", "Luna Lovegood", "Lavender Brown", "Hermione Granger"],
    "answer": "Luna Lovegood",
    "context": "Said on the Hogwarts Express in Half-Blood Prince while wearing her famous Spectrespecs."
  },
  {
    "id": 8,
    "question": "Which Ravenclaw Head of House eagerly instructed his students: 'Swish and flick, remember, swish and flick!'?",
    "options": ["Professor Snape", "Professor Flitwick", "Professor Lockhart", "Professor Slughorn"],
    "answer": "Professor Flitwick",
    "context": "Said during the iconic charms class in Philosopher's Stone when teaching the levitation charm, Wingardium Leviosa."
  },
  {
    "id": 9,
    "question": "Which Defense Against the Dark Arts professor was secretly a Ravenclaw holding Voldemort on the back of his head?",
    "options": ["Gilderoy Lockhart", "Remus Lupin", "Quirinus Quirrell", "Alastor Moody"],
    "answer": "Quirinus Quirrell",
    "context": "The primary twist and antagonist reveal at the climax of Philosopher's Stone."
  },
  {
    "id": 10,
    "question": "Instead of using a standard password like Gryffindor or Slytherin, how do you gain entry to the Ravenclaw Common Room?",
    "options": [
      "By answering a philosophical riddle posed by an eagle knocker.",
      "By tapping a specific brick pattern with a wand.",
      "By whispering a secret passcode that changes daily.",
      "By tickling a hidden painting of a silver eagle."
    ],
    "answer": "By answering a philosophical riddle posed by an eagle knocker.",
    "context": "A unique architectural choice reflecting the house's focus on critical thinking and intelligence over exclusive secrets."
  }
];

const HarryPotterQuiz = () => {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showContext, setShowContext] = useState(false);
  
   const [playCorrect] = useSound("/sounds/Rcorrect.mp3");
   const [playWrong] = useSound("/sounds/Rwrong.mp3");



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