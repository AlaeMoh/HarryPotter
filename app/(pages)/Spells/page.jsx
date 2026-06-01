
"use client";

import React, { useEffect, useState } from "react";
import { getSpells } from "../../../service/api";
import "../../../styles/spells.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWandSparkles,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function SpellsBook() {
  const [spells, setSpells] = useState([]);
  const [page, setPage] = useState(0);
  const [showCover, setShowCover] = useState(true);

  const spellsPerPage = 2;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getSpells();
        setSpells(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const totalPages = Math.ceil(spells.length / spellsPerPage);

  const startIndex = page * spellsPerPage;

  const currentSpells = spells.slice(
    startIndex,
    startIndex + spellsPerPage
  );

  const nextPage = () => {
    if (page < totalPages - 1) {
      setPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    
    <div className="spellbook-wrapper">
      {showCover ? (
        <div className="book-cover">
          <div className="cover-content">
            <button
              className="open-book-btn"
              onClick={() => setShowCover(false)}
            >
              Open Book
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="spellbook">

            {/* LEFT PAGE */}
            <div className="page left-page">
              {currentSpells[0] ? (
                <SpellCard spell={currentSpells[0]} />
              ) : (
                <EmptyPage />
              )}
            </div>

            {/* CENTER BIND */}
            <div className="book-binding"></div>

            {/* RIGHT PAGE */}
            <div className="page right-page">
              {currentSpells[1] ? (
                <SpellCard spell={currentSpells[1]} />
              ) : (
                <EmptyPage />
              )}
            </div>
          </div>

          {/* CONTROLS */}
          <div className="book-controls">
            <button
              className="nav-btn"
              onClick={prevPage}
              disabled={page === 0}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>

            <div className="page-indicator">
              Page {page + 1} / {totalPages}
            </div>

            <button
              className="nav-btn"
              onClick={nextPage}
              disabled={page >= totalPages - 1}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* SPELL CARD */
function SpellCard({ spell }) {
  return (
    <div className="card-content ">
    <div className="">
       <div className="card-content pt-5">
         {/* Main Spell Name */}
         <h2 className="spell-title pt-5">{spell.name}</h2>
        
         {/* Script Subtitle (Optional aesthetic touch) */}
         <div className="spell-script">{spell.name}</div>

         {/* Description Section */}
         <div className="spell-info">
           <h4 className="info-label">Usage</h4>
           <p className="info-text">{spell.description}</p>
         </div>

        {/* Wand Decoration at bottom */}
        <div className=""><FontAwesomeIcon icon={faWandSparkles}  className="wand-deco"/></div>
      </div>
    </div>
    </div>
  );
}

/* EMPTY PAGE */
function EmptyPage() {
  return (
    <div className="empty-page">
      <p>Blank magical parchment...</p>
    </div>
  );
}