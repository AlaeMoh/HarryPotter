"use client";

import React, { useState, useRef, useEffect } from "react";
import "../../../styles/greathall.css";
import { auth, db } from "@/firebase/firebase";
import { useRouter } from "next/navigation";
import {
  addDoc,
  collection,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWizardsOfTheCoast } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";


export default function Page() {
  const [currentRoom, setCurrentRoom] = useState("great-hall");
  const [showHouseSelector, setShowHouseSelector] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const router = useRouter();
  const messagesEndRef = useRef(null);

const houses = {
  gryffindor: {
    name: "Gryffindor",
    color: "#740001",
    secondaryColor: "#eeba30",
    icon: "🦁",
    image:"/images/gryflog.png",
    description: "Courage & Bravery",
    push: "/chatrooms/gryffindorChat",
  },
  slytherin: {
    name: "Slytherin",
    color: "#0b1f12",
    secondaryColor: "#aaaaaa",
    icon: "🐍",
    image:"/images/slythlogo.png",
    description: "Ambition & Cunning",
    push: "/chatrooms/slytherinChat",
  },
  ravenclaw: {
    name: "Ravenclaw",
    color: "#050815",
    secondaryColor: "#946b2d",
    icon: "🦅",
    image:"/images/ravlogo.png",
    description: "Wisdom & Wit",
    push: "/chatrooms/ravenclawChat",
  },
  hufflepuff: {
    name: "Hufflepuff",
    color: "#ecb939",
    secondaryColor: "#000000",
    icon: "🦡",
    image:"/images/hufflogo.png",
    description: "Loyalty & Hard Work",
    push: "/chatrooms/hufflepuffChat",
  },
};

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const q = query(
      collection(db, "chatrooms", currentRoom, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const firestoreMessages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMessages(firestoreMessages);
    });

    return () => unsubscribe();
  }, [currentRoom]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const user = auth.currentUser;

    if (!user) {
      alert("Please sign in first.");
      return;
    }

    try {
      await addDoc(
        collection(db, "chatrooms", currentRoom, "messages"),
        {
          uid: user.uid,
          user:
            user.displayName ||
            user.email ||
            "Unknown Wizard",
          house:
            currentRoom === "great-hall"
              ? "gryffindor"
              : currentRoom,
          text: message.trim(),
          createdAt: serverTimestamp(),
        }
      );

      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const getRoomName = () => {
    if (currentRoom === "great-hall") {
      return "The Great Hall";
    }

    return `${houses[currentRoom].name} Common Room`;
  };

  return (
    <div className="allContainer">
      <div className="afterContainer ">
        <div className="great-hall-container ">
          {/* Header */}
          <header className="chat-header">
            <div className="header-content">
              <h1 className="hall-title title">
                Welcome to {getRoomName()}
              </h1>

              <button
                className="house-selector-btn title"
                onClick={() => setShowHouseSelector(true)}
              >
                <FontAwesomeIcon icon={faWizardsOfTheCoast} style={{fontSize:"30px"}}/> Choose House Room
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="messages-container ">
            <div className="messages-list text-white">
              {messages.length === 0 ? (
                <div
                className="text-white"
                  style={{
                    textAlign: "center",
                    padding: "2rem",
                    opacity: 0.7,
                  }}
                >
                  No messages yet. Be the first wizard to speak ✨
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`message ${
                      msg.house || "gryffindor"
                    }`}
                  >
                    <div className="message-header">
                      <span
                        className="message-user"
                        style={{
                          color:
                            houses[msg.house]?.color ||
                            "#740001",
                        }}
                      >

                        {houses[msg.house]?.icon || "🧙"}{" "}
                        {msg.user}
                      </span>

                      <span className="message-time">
                        {msg.createdAt?.toDate
                          ? msg.createdAt
                              .toDate()
                              .toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                          : ""}
                      </span>
                    </div>

                    <div className="message-text">
                      {msg.text}
                    </div>
                  </div>
                ))
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <form
            className="message-input-container "
            onSubmit={sendMessage}
          >
            <input
              type="text"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder={`Send a message to ${getRoomName()}...`}
              className="message-input"
            />

            <button
              type="submit"
              className="send-button"
            >
              Send 🦉
            </button>
          </form>

          {/* House Selector */}
          {showHouseSelector && (
            <div
              className="modal-overlay"
              onClick={() =>
                setShowHouseSelector(false)
              }
            >
              <div
                className="modal-content"
                onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <h2 className="modal-title title">
                  Choose Your Chat Room
                </h2>

                <button
                  className="close-modal"
                  onClick={() =>
                    setShowHouseSelector(false)
                  }
                >
                  ✕
                </button>

                <div className="houses-grid title">
                  <button
                    className={`house-card great-hall ${
                      currentRoom === "great-hall"
                        ? "active"
                        : ""
                    }`}
                        onClick={() => {
                        setShowHouseSelector(false);
                        router.push(houses.push);
                        }}
                  >
                    <div className="house-icon">
                      🏰
                    </div>
                    <h3 className="title">The Great Hall</h3>
                    <p>Chat with everyone</p>
                  </button>

                  {Object.entries(houses).map(
                    ([key, house]) => (
                      <button
                        key={key}
                        className={`house-card ${key} ${
                          currentRoom === key
                            ? "active"
                            : ""
                        }`}
                            onClick={() => {
                            setShowHouseSelector(false);
                            router.push(`${house.push}`);
                            }}
                        style={{
                          borderColor: house.color,
                        }}
                      >
                  <div
                    className="house-icon"
                    style={{
                      fontSize: "3rem",
                      position: "relative",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: "60px" 
                    }}
                  >
                {house.image ? (
                  <Image 
                    src={house.image} 
                    width={80} 
                    height={80} 
                    alt={`${house.name} logo`}
                    className="house-logo-img"
                  />
                ) : (
                  house.icon
                )}
              </div>

                        <h3
                          style={{
                            color: house.color,
                          }}
                        >
                          {house.name}
                        </h3>

                        <p
                          style={{
                            color:
                              house.secondaryColor,
                          }}
                        >
                          {house.description}
                        </p>

                        <div className="enter-room-text">
                          Enter Common Room
                        </div>
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}