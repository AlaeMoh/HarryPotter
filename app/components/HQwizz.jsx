"use client"
import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/hufflepuffQuizz.css';
import useSound from 'use-sound';

const questions = [
  {
    "id": 1,
    "question": "Which proud Hufflepuff famously yelled to Harry during the Triwizard Tournament: 'I realize I never really thanked you properly for tipping me off about those dragons'?",
    "options": ["Cedric Diggory", "Ernie Macmillan", "Justin Finch-Fletchley", "Cormac McLaggen"],
    "answer": "Cedric Diggory",
    "context": "Said in Goblet of Fire in the Hogwarts corridors when Cedric returns the favor by telling Harry how to open the Golden Egg in the prefects' bathroom."
  },
  {
    "id": 2,
    "question": "Which quirky Hufflepuff told a No-Maj/Muggle: 'My philosophy is that worrying means you suffer twice'?",
    "options": ["Theseus Scamander", "Newt Scamander", "Jacob Kowalski", "Albus Dumbledore"],
    "answer": "Newt Scamander",
    "context": "Said to Jacob Kowalski in Fantastic Beasts and Where to Find Them while tracking down his escaped magical creatures."
  },
  {
    "id": 3,
    "question": "Which fierce Hufflepuff Auror snapped: 'Don't call me Nymphadora, Remus. It's Tonks'?",
    "options": ["Nymphadora Tonks", "Kingsley Shacklebolt", "Emmeline Vance", "Hestia Jones"],
    "answer": "Nymphadora Tonks",
    "context": "Said in Order of the Phoenix when the Advance Guard first arrives at Privet Drive to rescue Harry."
  },
  {
    "id": 4,
    "question": "During a Herbology class, which Hufflepuff Head of House commanded: 'Three seconds... one, two, three. Ear-muffs on!'?",
    "options": ["Professor McGonagall", "Professor Sprout", "Madam Hooch", "Professor Trelawney"],
    "answer": "Professor Sprout",
    "context": "Said in Chamber of Secrets right before demonstrating how to repot crying juvenile Mandrakes."
  },
  {
    "id": 5,
    "question": "Who proudly declared to the MACUSA President: 'I’m more of a chaser of beasts, really', when asked if he was an exterminator?",
    "options": ["Gellert Grindelwald", "Jacob Kowalski", "Newt Scamander", "Lally Hicks"],
    "answer": "Newt Scamander",
    "context": "Said when Newt is interrogated by Seraphina Picquery after his suitcase causes chaos in New York."
  },
  {
    "id": 6,
    "question": "Which Hufflepuff ghost cheerfully welcomes first-years saying: 'Hope to see you in Hufflepuff! My old House, you know!'?",
    "options": ["The Nearly Headless Nick", "The Grey Lady", "The Bloody Baron", "The Fat Friar"],
    "answer": "The Fat Friar",
    "context": "Said in the Philosopher's Stone book/film adaptation when the ghosts float through the entrance hall before the Sorting Ceremony."
  },
  {
    "id": 7,
    "question": "Whose tragic death prompted Albus Dumbledore to state in the Great Hall: 'He was a good and loyal friend, a hard worker, he valued fair play'?",
    "options": ["Sirius Black", "Alastor Moody", "Cedric Diggory", "Fred Weasley"],
    "answer": "Cedric Diggory",
    "context": "Said during the emotional end-of-term memorial speech at the conclusion of Goblet of Fire."
  },
  {
    "id": 8,
    "question": "Which brave Hufflepuff explicitly told Harry in the Room of Requirement: 'The Hufflepuffs want to stay and fight too!'?",
    "options": ["Zacharias Smith", "Ernie Macmillan", "Hannah Abbott", "Susan Bones"],
    "answer": "Ernie Macmillan",
    "context": "Said during Deathly Hallows: Part 2 when Hogwarts prepares for the final battle against Voldemort's forces."
  },
  {
    "id": 9,
    "question": "Which Hufflepuff famously altered her hair appearance at the dinner table, shifting it to a bright bubblegum pink?",
    "options": ["Cho Chang", "Nymphadora Tonks", "Lavender Brown", "Fleur Delacour"],
    "answer": "Nymphadora Tonks",
    "context": "Demonstrated during dinner at Number 12, Grimmauld Place in Order of the Phoenix, showing off her abilities as a Metamorphmagus."
  },
  {
    "id": 10,
    "question": "Whose legendary golden cup artifact was stolen from the Lestrange Gringotts vault because it was secretly turned into a Horcrux?",
    "options": ["Rowena Ravenclaw", "Godric Gryffindor", "Helga Hufflepuff", "Salazar Slytherin"],
    "answer": "Helga Hufflepuff",
    "context": "The central plot point and object of the heist in Deathly Hallows: Part 2 to destroy Voldemort's soul pieces."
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
  
   const [playCorrect] = useSound("/sounds/Hcorrect.mp3");
   const [playWrong] = useSound("/sounds/Hwrong.mp3");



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