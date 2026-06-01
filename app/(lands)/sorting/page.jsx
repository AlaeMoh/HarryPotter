"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import "../../../styles/sorting.css";
import sorting from "../../../public/images/sorting-hat-angry.gif";
import Image from "next/image";

import { faHatWizard } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from 'next/navigation'
import useSound from 'use-sound';

// import gryffindorSound from "../../../public/sounds/gryffindor.mp3";
// import hufflepuffSound from "../../../public/sounds/hufflepuff.mp3";
// import ravenclawSound from "../../../public/sounds/ravenclaw.mp3";
// import slytherinSound from "../../../public/sounds/slytherin.mp3";

const houses = [
  {
    name: "Gryffindor",
    class: "gryffindor",
    thinkingPhrases: [
      "Hmm, difficult. Very difficult...",
      "I see courage, yes...",
      "Not sure where to put you...",
      "You could be great, you know...",
      "Interesting... very interesting...",
    ],
  },
  {
    name: "Slytherin",
    class: "slytherin",
    thinkingPhrases: [
      "I see ambition... powerful ambition.",
      "You know exactly what you want.",
      "There is a certain sharpness here.",
      "You seek greatness.",
      "You wouldn't mind a climb to the top.",
    ],
  },
  {
    name: "Ravenclaw",
    class: "ravenclaw",
    thinkingPhrases: [
      "Ah, a mind that never rests...",
      "Wit beyond measure...",
      "There is logic in your thoughts.",
      "A love for learning itself...",
      "I see a deep well of wonder.",
    ],
  },
  {
    name: "Hufflepuff",
    class: "hufflepuff",
    thinkingPhrases: [
      "There is kindness here...",
      "A steady heart indeed.",
      "You value friendship greatly.",
      "Hard work does not frighten you.",
      "A quiet kind of bravery...",
    ],
  },
];

export default function SortingHat  ()  {
  const [phase, setPhase] = useState("idle"); // idle | thinking | result
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [currentPhrase, setCurrentPhrase] = useState("");
    // sounds
  const [playGryffindor] = useSound("/sounds/gryffindor.mp3");
  const [playHufflepuff] = useSound("/sounds/hufflepuff.mp3");
  const [playRavenclaw] = useSound("/sounds/ravenclaw.mp3");
  const [plaSlytherin] = useSound("/sounds/slytherin.mp3");


  const Sounds = () => {
    if(selectedHouse.name === "Gryffindor"){
      playGryffindor()
    }else if (selectedHouse.name === "Slytherin"){
      plaSlytherin()
    }else if (selectedHouse.name === "Ravenclaw"){
      playRavenclaw()
    }else{
      playHufflepuff()
    }
  
};


//timers

  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const router = useRouter()

  // Clear all timers
  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Start sorting process
  const startSorting = useCallback(() => {
    clearTimers();

    // 1. Pick random house FIRST
    const randomHouse =
      houses[Math.floor(Math.random() * houses.length)];
        // console.log(houses.length)
    // Save selected house
    setSelectedHouse(randomHouse);

    // 2. Enter thinking phase
    setPhase("thinking");

    // Start with the first phrase for this house
    let phraseIndex = 0;
    setCurrentPhrase(randomHouse.thinkingPhrases[phraseIndex]);

    // 3. Show ONLY phrases from the selected house
    intervalRef.current = setInterval(() => {
      phraseIndex =
        (phraseIndex + 1) % randomHouse.thinkingPhrases.length;

      setCurrentPhrase(
        randomHouse.thinkingPhrases[phraseIndex]
      );
    }, 1500);

    // 4. After 6–12 seconds, announce the selected house
    const suspenseTime =
      Math.floor(Math.random() * 5000) + 5000;

    timeoutRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setPhase("result");
    }, suspenseTime);
  }, [clearTimers]);

  // Reset sorting
  const resetSorting = useCallback(() => {
    clearTimers();
    setPhase("idle");
    setSelectedHouse(null);
    setCurrentPhrase("");
  }, [clearTimers]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  //handle selection

     const handleSelect = () => {
    router.push(`/${selectedHouse.name}`); 
      // console.log(selectedHouse.name)
  };
  return (

    <div className="sorting-wrapper">
      <h1 className="sorting-title title">
        Hogwarts Sorting Ceremony
      </h1>

      {/* Initial button */}
      {phase === "idle" && (
        <button
          className="sort-btn primary title"
          onClick={startSorting}
        >
          <FontAwesomeIcon icon={faHatWizard} />
          Sort Me!
        </button>
      )}

      {/* Thinking and Result Stages */}
      {(phase === "thinking" || phase === "result") && (
        <div className="sorting-stage">
          <div className="hat-container">
            <Image
              src={sorting}
              alt="Sorting Hat"
              height={350}
              className={`sorting-hat ${
                phase === "thinking" ? "anim-wiggle" : ""
              }`}
            />
          </div>

          {/* Thinking phase: show phrases from selected house only */}
          {phase === "thinking" && selectedHouse && (
            <p className="thinking-text">
              {currentPhrase}
              <span className="dots-anim"></span>
            </p>
          )}

          {/* Result phase: announce selected house */}
          {phase === "result" && selectedHouse && (
            <div>
              <h2 className={`result-card`}>
                {selectedHouse.name && Sounds()}
                  {selectedHouse.name}
              </h2>

              <button
                className="sort-btn secondary title"
                onClick={resetSorting}
              >
                🔮 Sort Again
              </button>
              <br></br>
              <button className="btn " onClick={handleSelect}>Go to {selectedHouse.name} Common Room</button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};

