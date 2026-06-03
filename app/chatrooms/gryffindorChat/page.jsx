"use client";


import React, { useEffect, useRef, useState } from "react";
import Dropdown from 'react-bootstrap/Dropdown';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "@/firebase/firebase";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { useRouter } from "next/navigation";
import "../../../styles/gryffchat.css"
import Logo from "../../../public/images/gryflog.png"
import Image from "next/image";


export default function GryffindorRoom() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [wizardHouse, setWizardHouse] =
      useState("");
    const [messages, setMessages] =
      useState([]);
    const [onlineUsers, setOnlineUsers] =
      useState([]);
    const [message, setMessage] =
      useState("");
    const messagesEndRef = useRef(null);
    const currentRoom = "gryffindor";

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (currentUser) => {
          if (!currentUser) {
            router.push("/login");
            return;
          }

          setUser(currentUser);

          /*
          LOAD WIZARD DATA
          */

          const wizardRef = doc(
            db,
            "wizards",
            currentUser.uid
          );

          const wizardSnap =
            await getDoc(wizardRef);

          if (wizardSnap.exists()) {
            const wizardData =
              wizardSnap.data();

            setWizardHouse(
              wizardData.house
            );
          }
        }
      );

    return () => unsubscribe();
  }, [router]);

  /*
  =====================================
  REALTIME MESSAGES
  =====================================
  */

  useEffect(() => {
    const q = query(
      collection(
        db,
        "chatrooms",
        currentRoom,
        "messages"
      ),
      orderBy("createdAt", "asc")
    );

    const unsubscribe =
      onSnapshot(q, (snapshot) => {
        const loadedMessages =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

        setMessages(loadedMessages);
      });

    return () => unsubscribe();
  }, []);

  /*
  =====================================
  AUTO SCROLL
  =====================================
  */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  /*
  =====================================
  ONLINE USERS
  =====================================
  */

  useEffect(() => {
    if (!user) return;

    const userRef = doc(
      db,
      "chatrooms",
      currentRoom,
      "onlineUsers",
      user.uid
    );

    const joinRoom = async () => {
      await setDoc(userRef, {
        uid: user.uid,

        name:
          user.displayName ||
          "Unknown Wizard",

        house: wizardHouse,

        joinedAt:
          serverTimestamp(),
      });
    };

    joinRoom();

    return async () => {
      await deleteDoc(userRef);
    };
  }, [user, wizardHouse]);

  /*
  =====================================
  LISTEN ONLINE USERS
  =====================================
  */

  useEffect(() => {
    const q = collection(
      db,
      "chatrooms",
      currentRoom,
      "onlineUsers"
    );

    const unsubscribe =
      onSnapshot(q, (snapshot) => {
        const users =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

        setOnlineUsers(users);
      });

    return () => unsubscribe();
  }, []);

  /*
  =====================================
  SEND MESSAGE
  =====================================
  */

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    if (!user) return;

    try {
      await addDoc(
        collection(
          db,
          "chatrooms",
          currentRoom,
          "messages"
        ),
        {
          uid: user.uid,

          user:
            user.displayName ||
            "Unknown Wizard",

          text: message,

          house:
            wizardHouse ||
            "gryffindor",

          createdAt:
            serverTimestamp(),
        }
      );

      setMessage("");

    } catch (error) {
      console.error(error);
    }
  };

  /*
  =====================================
  UI
  =====================================
  */

  return (
    <div className="all">
    <div className="gryffindor-room">
      {/* Header */}
      <header className="gryff-header pt-5 title">
       
        <div className="crest">
       <Image 
      src={Logo} 
     width={100} 
      height={100} 
   alt="logo"
 className="house-logo-img pt-5"
     />
        </div>

        <div>
          <h1>Gryffindor Owlery</h1>
          <p>Courage • Bravery • Determination</p>
        </div>

        <div className="change-chat">
          {/* <button >Apparate to another house</button> */}
              <Dropdown>
            <Dropdown.Toggle variant="" id="dropdown-basic" className=" font">
              Apparate to another house
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="/chatrooms/great-hall">greathall</Dropdown.Item>
              <Dropdown.Item href="/chatrooms/hufflepuffChat">hufflepuff </Dropdown.Item>
              <Dropdown.Item href="/chatrooms/ravenclawChat">Ravenclaw</Dropdown.Item>
               <Dropdown.Item href="/chatrooms/slytherinChat">Slytherin</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
         
          </div>
      </header>

      <div className="gryff-layout">
        {/* Chat Area */}
        <div className="chat-section title ">
          <div className="portrait-message">
            📜 The Fat Lady:
            <span>
              &quot;Password accepted. Welcome home.&quot;
            </span>
          </div>

           <div className="messages-container">

            {messages.map((msg) => {
              const isMine =
                msg.uid === user?.uid;

              return (
                <div
                  key={msg.id}
                  className={`message-card ${
                    isMine
                      ? "my-message"
                      : "other-message"
                  }`}
                >
                  <div className="message-top">

                    <span className="wizard-name">
                      🦁 {msg.user}
                    </span>

                    <span className="message-time">
                      {msg.createdAt?.toDate
                        ? msg.createdAt
                            .toDate()
                            .toLocaleTimeString(
                              [],
                              {
                                hour:
                                  "2-digit",
                                minute:
                                  "2-digit",
                              }
                            )
                        : ""}
                    </span>

                  </div>

                  <div className="message-text">
                    {msg.text}
                  </div>
                </div>
              );
            })}

            <div
              ref={messagesEndRef}
            />
          </div>


          <form
            onSubmit={sendMessage}
            className="chat-input-area"
          >
            <input
              type="text"
              className="chat-input"
              placeholder="Send an owl..."
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
            />
            <button
              type="submit"
              className="send-btn"
            >
              Send 🦉
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <aside className="members-sidebar">

          <h5 className="title online">
            ⚡ Wizards Online (
            {onlineUsers.length})
          </h5>

          {onlineUsers.map(
            (wizard) => (
              <div
                key={wizard.uid}
                className="wizard-card title"
              >
                {wizard.house ===
                  "gryffindor" &&
                  "🦁"}

                {wizard.house ===
                  "slytherin" &&
                  "🐍"}

                {wizard.house ===
                  "ravenclaw" &&
                  "🦅"}

                {wizard.house ===
                  "hufflepuff" &&
                  "🦡"}

                {" "}
                {wizard.name}
              </div>
            )
          )}
        </aside>
      </div>
    </div>
    </div>

  );
}