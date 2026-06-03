"use client";

import React, { useEffect, useState } from "react";
import { getHufflepuff } from "../../../service/api";
import "../../../styles/hufflepuff.css";
import Qwiz from "../../components/HQwizz" 
import { useRouter } from 'next/navigation';

export default function Hufflepuff() {
  const [hufflepuff, setHufflepuff] = useState([]);
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getHufflepuff();
        const images= data.slice(0,1)
        setHufflepuff(images);
        console.log(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="hufflepuff">
      <div className="hufflepuff-croom">
      {/* HERO SECTION */}
      <div className="hufflepuff-content">
        <div className="container d-flex justify-content-center ">
          <div className="row align-items-center ">

            {/* CONTENT */}
            <div className="col-lg-12 col-md-12 order-md-2 order-1 text-center">
              <h1 className="houseTitle ">
                Welcome to Hufflepuff Common Room
              </h1>

              <p className="introText">
                One of the four Hogwarts houses,In keeping with its reputation as the house of the most agile minds at Hogwarts
                 <br></br>Our founder, Helga Hufflepuff.
              </p>

              <div className="row g-4 mt-2">
                <div className="col-12">
                  <div className="infoCard">
                    <p>
                      You might belong in Hufflepuff,
                        Where they are just and loyal,
                        Those patient Hufflepuffs are true,
                        And unafraid of toil.
                    </p>

                    <p>
                  Remember, I don't think there are any monsters in this world. 
                    Just things we don't understand yet, or haven't had the patience to learn.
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
      <div className="hufflepuff-characters-section ">
        <div className="container py-5">
          <h2 className="section-title hufflepuff-text text-center mb-5">
            Notable Hufflepuffs
          </h2>

          <div className="row g-4 justify-content-center">
            {hufflepuff?.map((character) => (
              <div
                key={character.id}
                className="col-xl-6 col-lg-6 col-md-6 col-12"

              >
                <div className="character-card">
                  <h4 className="pt-3 house-title text-center">hufflepuff</h4>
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
                    
                    <h1 className="text-dark ps-5  charc-name">Name :{character.name}</h1>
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
         <button className="btn btn-gryf p-3 mt-5">View All hufflepuff Team</button>
         <button className="btn btn-gryf p-3 mt-5" onClick={()=>router.push("/chatrooms/hufflepuffChat")}>Chat with your House Mates</button>

          </div>
          
        </div>

      </div>

            <div className="canvas">
             <Qwiz/>
            
      </div>
    </div>
  );
}