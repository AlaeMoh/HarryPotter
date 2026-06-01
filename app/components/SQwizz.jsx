"use client"
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/slytherinQwizz.css';
import useSound from 'use-sound';

const questions=[
  {
    "id": 1,
    "question": "Who said: 'We must all face the choice between what is right and what is easy'?",
    "options": ["Severus Snape", "Albus Dumbledore", "Horace Slughorn", "Regulus Black"],
    "answer": "Albus Dumbledore",
    "context": "Said to Harry in Goblet of Fire regarding the return of Voldemort, a choice many Slytherins famously struggled with."
  },
  {
    "id": 2,
    "question": "Which Slytherin famously sneered: 'My father will hear about this!'?",
    "options": ["Draco Malfoy", "Lucius Malfoy", "Pansy Parkinson", "Tom Riddle"],
    "answer": "Draco Malfoy",
    "context": "Draco's iconic catchphrase whenever things didn't go his way, most notably after being attacked by Buckbeak."
  },
  {
    "id": 3,
    "question": "Who said: 'There is no good and evil, there is only power and those too weak to seek it'?",
    "options": ["Lord Voldemort", "Professor Quirrell", "Lucius Malfoy", "Bellatrix Lestrange"],
    "answer": "Professor Quirrell",
    "context": "Quirrell repeating the philosophy taught to him by Lord Voldemort (Tom Riddle, the ultimate Heir of Slytherin) in Philosopher's Stone."
  },
  {
    "id": 4,
    "question": "Which Head of Slytherin House asked Harry: 'Do you remember me telling you we are practicing non-verbal spells, Potter?'",
    "options": ["Horace Slughorn", "Severus Snape", "Dolores Umbridge", "Phineas Nigellus Black"],
    "answer": "Severus Snape",
    "context": "Said during a Defense Against the Dark Arts lesson in Half-Blood Prince when Harry yelled 'Shield!' aloud."
  },
  {
    "id": 5,
    "question": "Who admitted: 'I don't think you're a bad person' to Harry, showing a remarkably open-minded Slytherin trait?",
    "options": ["Draco Malfoy", "Horace Slughorn", "Regulus Black", "Narcissa Malfoy"],
    "answer": "Horace Slughorn",
    "context": "Said by Slughorn in Half-Blood Prince when discussing Lily Potter's brilliant potion-making skills and kindness."
  },
  {
    "id": 6,
    "question": "Which Slytherin fiercely declared: 'I killed Sirius Black!' during the Battle of the Department of Mysteries?",
    "options": ["Lord Voldemort", "Bellatrix Lestrange", "Lucius Malfoy", "Severus Snape"],
    "answer": "Bellatrix Lestrange",
    "context": "Taunted by Bellatrix as she ran through the Ministry of Magic in Order of the Phoenix."
  },
  {
    "id": 7,
    "question": "Who whispered to Voldemort that Harry Potter was dead, secretly saving Harry to find her son?",
    "options": ["Bellatrix Lestrange", "Narcissa Malfoy", "Pansy Parkinson", "Andromeda Tonks"],
    "answer": "Narcissa Malfoy",
    "context": "The pivotal moment in Deathly Hallows: Part 2 where Slytherin self-preservation and family loyalty altered history."
  },
  {
    "id": 8,
    "question": "Which young Slytherin said: 'I can make things move without touching them. I can make animals do what I want them to do'?",
    "options": ["Draco Malfoy", "Tom Riddle", "Severus Snape", "Regulus Black"],
    "answer": "Tom Riddle",
    "context": "An 11-year-old Tom Riddle explaining his dark talents to Dumbledore at Wool's Orphanage in Half-Blood Prince."
  },
  {
    "id": 9,
    "question": "Who uttered the heart-wrenching, single-word response: 'Always.'?",
    "options": ["Regulus Black", "Severus Snape", "Lucius Malfoy", "Horace Slughorn"],
    "answer": "Severus Snape",
    "context": "Snape's final revelation to Dumbledore about his lifelong love for Lily Potter, changing how the world viewed his loyalty."
  },
  {
    "id": 10,
    "question": "During the sorting ceremony, who or what said: 'You could be great, you know, it’s all here in your head, and Slytherin will help you on the way to greatness'?",
    "options": ["The Sorting Hat", "Severus Snape", "Albus Dumbledore", "Draco Malfoy"],
    "answer": "The Sorting Hat",
    "context": "The Sorting Hat whispering to Harry in Philosopher's Stone about the ambition and potential inside him."
  }
]


export default function SQwizz() {
   const [shuffledQuestions, setShuffledQuestions] = useState([]);
   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
   const [score, setScore] = useState(0);
   const [showResult, setShowResult] = useState(false);
   const [selectedAnswer, setSelectedAnswer] = useState(null);
   const [isAnswered, setIsAnswered] = useState(false);
   const [showContext, setShowContext] = useState(false);
   
    const [playCorrect] = useSound("/sounds/Scorrect.mp3");
    const [playWrong] = useSound("/sounds/Swrong.mp3");
 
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
        <h1 className='title'>Test Your House Knowlege</h1>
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
        
        <h3 className="question-text">{currentQuestion?.question}</h3>
        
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
  )
}
