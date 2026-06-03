"use client";

import React, { useEffect, useState } from "react";
import { getslytherin } from "../../../service/api";
import Image from "next/image";
import "../../../styles/slytherin.css";
import SQwizz from "../../components/SQwizz";
import { useRouter } from 'next/navigation';


export default function Slytherin() {
  const [slytherin, setSlytherin] = useState([]);
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getslytherin();
        const images= data.slice(0,9)
        setSlytherin(images);
        console.log(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    
        <div className="slytherin">
      <div className="slytherin-croom">
      {/* HERO SECTION */}
      <div className="slytherin-content">
        <div className="container d-flex justify-content-center ">
          <div className="row align-items-center">

            {/* CONTENT */}
            <div className="col-lg-12 col-md-12 order-md-2 order-1 text-center">
              <h1 className="houseTitle title">
                Welcome to slytherin Common Room
              </h1>

              <p className="introText">
                 One of the four Hogwarts houses,Slytherins tended to be ambitious, shrewd, cunning, strong leaders, and It will help in way to greatness. <br></br>
                Founded by Salazar Slytherin.              </p>

              <div className="row g-4 mt-2">
                <div className="col-12">
                  <div className="infoCard">
                   <p>
                      If You Have Arrived to our Dungeon, members are often strategic, self-preserving, and fiercely loyal to their inner circle
                     </p>

                     <p>
                      Rembember, Slytherin Will Help You on the way to Greatness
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
      <div className="slytherin-characters-section ">
        <div className="container py-5">
          <h2 className="section-title slytherin-text text-center mb-5">
            Notable slytherins
          </h2>
        <div className="slytherin-cards-container">
          <div className="row g-4 justify-content-center">
            {slytherin?.map((character) => (
              <div
                key={character.id}
                className="col-xl-6 col-lg-6 col-md-6 col-12"              >
                <div className="character-card">
                  <h4 className="pt-3 house-title text-center">Slytherin</h4>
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
                  <div className="main-info pt-3 ">
                    
                    <h1 className="text-dark charc-name">Name :{character.name}</h1>
                      
                      <div className="div text-center">
                       <div className="row ">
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
                        <p className="alternateName">Wood: {character.wand?.wood || "Unknown"}, Core: {character.wand.core}</p>
                        
                      </span>
                    
                    </div>
                        </div>
                  </div>
                    </div>
                </div>
              </div>
            ))}
                    <button className="btn btn-gryf p-3 mt-5">View All Slytherin Team</button>
         <button className="btn btn-gryf p-3 mt-5" onClick={()=>router.push("/chatrooms/slytherinChat")}>Chat with your House Mates</button>

          </div>
          
        </div>
      </div>
      </div>
            {/* CANVAS */}
      <div className="canvas">
            <SQwizz/>
      </div>
    </div>
  );
}
