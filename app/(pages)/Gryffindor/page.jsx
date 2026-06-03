"use client";

import React, { useEffect, useState } from "react";
import { getGryffindor } from "../../../service/api";
import "../../../styles/gryffindor.css";
import logo from "../../../public/images/gryffindorlogo2.jpg";
import Image from "next/image";
import Qwiz from "../../components/GQwizz";
import { useRouter } from 'next/navigation';


export default function Gryffindor() {
  const [gryffindor, setGryffindor] = useState([]);
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getGryffindor();
        const images= data.slice(0,10)
        setGryffindor(images);
        console.log(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="gryffindor">
      <div className="gryffindor-croom">
      {/* HERO SECTION */}
      <div className="gryffindor-content">
        <div className="container d-flex justify-content-center ">
          <div className="row align-items-center">

            {/* CONTENT */}
            <div className="col-lg-12 col-md-12 order-md-2 order-1 text-center">
              <h1 className="houseTitle">
                Welcome to Gryffindor Common Room
              </h1>

              <p className="introText">
                One of the four Hogwarts houses, valuing bravery, daring,
                nerve, and chivalry. Founded by Godric Gryffindor.
              </p>

              <div className="row g-4 mt-2">
                <div className="col-12">
                  <div className="infoCard">
                    <p>
                      You might belong in Gryffindor, Where dwell the brave at
                      heart, Their daring, nerve and chivalry Set Gryffindors
                      apart.
                    </p>

                    <p>
                      Remember It Takes a Great Deal of Courage to Stand up to
                      Your Enemies. But a Great Deal More to Stand up to Your
                      Friends.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
            </div>
      {/* STUDENTS SECTION */}
      <div className="gryffindor-characters-section ">
        <div className="container py-5">
          <h2 className="section-title gryffindor-text text-center mb-5  title">
            Notable Gryffindors
          </h2>
      
          <div className="gryffinor-cards-container">

          <div className="row g-4 justify-content-center">
            {gryffindor?.map((character) => (
              <div
                key={character.id}
                className="col-xl-6 col-lg-6 col-md-6 col-12"
              >
                <div className="character-card">
                  <h4 className="pt-3 house-title text-center title">Gryffindor</h4>
                  <div className="card-image">
                     <img
                      src={
                        character.image || "/placeholder-character.png"
                      }
                      alt={character.name}
                      className="character-image"
                      onError={(e) => {
                        e.currentTarget.src =
                          "/placeholder-character.png";
                        e.currentTarget.alt = "Character portrait";
                      }}
                    />


                  </div>
                  <div className="main-info pt-3">
                    
                    <h1 className="text-dark ps-5  charc-name title">Name :{character.name}</h1>
                       <div className="row">
                        <div className="col-6">
                       
                       {character.alternate_names?.[0] && (
                      <span className="label ps-5 ">
                        <span >
                          Also known as:
                        </span>{" "}
                        <p className="alternateName">{character.alternate_names[0]}</p>
                        
                      </span>
                    )}
                    </div>
                        <div className="col-6">
                          <span className="label"> Ancestry: </span>
                      <p className="label">
                        {character.ancestry || "Unknown"}
                      </p>
                        </div>
                        </div>

                      {/* seconddd */}
                     <div className="row">
                        <div className="col-6">
                       
                      <span className="label ps-5 ">
                        <span >
                          Date Of Birth:
                        </span>{" "}
                        <p className="alternateName">{character.dateOfBirth}</p>
                        
                      </span>
                    
                    </div>
                        <div className="col-6">
                          <span className="label"> Patronus: </span>
                      <p className="label">
                        {character.patronus || "Unknown"}
                      </p>
                        </div>
                        </div>

                     { /* Thirdddd */}
                         <div className="row">
                        <div className="col-6">
                       
                      <span className="label ps-5 ">
                        <span >
                          Eye Colour:
                        </span>{" "}
                        <p className="alternateName">{character.eyeColour}</p>
                        
                      </span>
                    
                    </div>
                        <div className="col-6">
                          <span className="label"> Hair Colour: </span>
                      <p className="label">
                        {character.hairColour || "Unknown"}
                      </p>
                        </div>
                        </div>

                        {/* Forth */}
                  <div className="row">
                        <div className="col-12">
                       
                      <span className="label ps-5 ">
                        <span >
                          Wand:
                        </span>
                        <p className="alternateName">Wood: {character.wand.wood}, Core: {character.wand.core}</p>
                        
                      </span>
                    
                    </div>
                        </div>
                  </div>

                </div>
              </div>
            ))}
                    <button className="btn btn-gryf p-3 mt-5">View All Griffyndor Team</button>
                    <button className="btn btn-gryf p-3 mt-5" onClick={()=>router.push("/chatrooms/gryffindorChat")}>Chat with your House Mates</button>

          </div>
          </div>
        </div>

      </div>
            {/* CANVAS */}
      <div className="canvas">
             <Qwiz/>
            
      </div>
    </div>
  );
}