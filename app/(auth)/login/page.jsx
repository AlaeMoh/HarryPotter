"use client"

import React, { useState, useEffect, useRef } from 'react';
import '../../../styles/login.css';
import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { useRouter } from "next/navigation";

import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth, db } from "../../../firebase/firebase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import useSound from 'use-sound';

export default function LoginPage() {
  const canvasRef = useRef(null);
  const router= useRouter()
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
const [playLogin, { duration }] = useSound(
  "/sounds/alohomora.mp3"
);
  // Starfield Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let animationId;
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      stars = Array.from({ length: 200 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.005 + 0.002,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      stars.forEach((s) => {
        const a =
          0.3 +
          0.7 *
            ((Math.sin(time * s.speed * 200 + s.phase) + 1) / 2);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 180, 120, ${a * 0.8})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setMessage("");

  try {
    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    console.log(
      "Logged In:",
      userCredential.user
    );

    setSuccess(true);

    setMessage("Welcome back wizard ✨");

    playLogin();

    setTimeout(() => {
      router.push("/");
    }, duration || 2000);

  } catch (error) {
    console.log(error.code);

    if (
      error.code === "auth/user-not-found"
    ) {
      setMessage(
        "No Hogwarts letter found. Please sign up."
      );
    } else if (
      error.code === "auth/wrong-password"
    ) {
      setMessage("Incorrect Spell.");
    } else if (
      error.code === "auth/invalid-credential"
    ) {
      setMessage(
        "Invalid email or password."
      );
    } else {
      setMessage("Something went wrong.");
    }
  } finally {
    setLoading(false);
  }
};


const handleGoogleLogin = async () => {
  try {
    const provider = new GoogleAuthProvider();

    const result = await signInWithPopup(auth, provider);

    console.log("USER:", result.user);

    alert(`Welcome ${result.user.displayName}`);
  } catch (error) {
    console.log(error);
  }
};
  return (
    <div className="container-fluid pt-3">
      <div
        className="container min-vh-100 d-flex justify-content-center align-items-center position-relative"
        style={{ zIndex: 10,
          paddingTop:"80px"
         }}
      >
        <div className="hp-content-wrapper w-100">
          <div className="hp-login-wrapper">
            {/* Background Effects */}
            <canvas ref={canvasRef} className="hp-starfield" />
            <div className="hp-fog" />

            <div
              className="container d-flex justify-content-center align-items-center min-vh-100 position-relative"
              style={{ zIndex: 10 }}
            >
              {/* MAIN LAYOUT */}
              <div className="hp-layout">

                {/* LEFT SIDE */}
                <div className="hp-left-section">

                  {/* LOGIN CARD */}
                  <div className="hp-card card shadow-lg">

                    {/* Hogwarts Crest */}
                    <div className="hp-crest mb-3 text-center">
                      <svg
                        viewBox="0 0 100 100"
                        width="70"
                        height="70"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M50 5 L90 20 L85 65 Q80 85 50 95 Q20 85 15 65 L10 20 Z"
                          fill="none"
                          stroke="#d4a843"
                          strokeWidth="2"
                          opacity="0.8"
                        />

                        <path
                          d="M50 12 L82 24 L78 62 Q74 78 50 88 Q26 78 22 62 L18 24 Z"
                          fill="none"
                          stroke="#d4a843"
                          strokeWidth="1"
                          opacity="0.3"
                        />

                        <text
                          x="50"
                          y="62"
                          textAnchor="middle"
                          fontFamily="Cinzel Decorative, serif"
                          fontSize="36"
                          fill="#d4a843"
                          opacity="0.9"
                        >
                          H
                        </text>

                        <circle
                          cx="25"
                          cy="30"
                          r="1.5"
                          fill="#d4a843"
                          opacity="0.5"
                        />

                        <circle
                          cx="75"
                          cy="30"
                          r="1.5"
                          fill="#d4a843"
                          opacity="0.5"
                        />

                        <circle
                          cx="50"
                          cy="22"
                          r="1"
                          fill="#d4a843"
                          opacity="0.4"
                        />
                      </svg>
                    </div>

                    {/* Title */}
                    <h1 className="hp-title text-center">
                      Hogwarts
                    </h1>

                    <p className="hp-subtitle text-center text-uppercase">
                      Student Portal
                    </p>

                    <div className="hp-divider mb-4">
                      <span className="hp-divider-icon">⚡</span>
                    </div>
                      <div className='message'> {message && <p>{message}</p>}</div>

                    {/* FORM */}
                    <form
                      onSubmit={handleSubmit}
                      className="hp-login-form"
                    >
                      {/* <div className='message'> {message && <p>{message}</p>}</div> */}
                      {/* EMAIL */}
                      <div className="form-group mb-3">
                        <label
                          htmlFor="email"
                          className="hp-label"
                        >
                          Owl Post Address
                        </label>

                        <div className="input-group">
                          <span className="input-group-text hp-icon">
                            🦉
                          </span>

                          <input
                            id="email"
                            type="email"
                            className="form-control hp-input"
                            placeholder="harry@hogwarts.edu"
                            value={email}
                            onChange={(e) =>
                              setEmail(e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>

                      {/* PASSWORD */}
                      <div className="form-group mb-3">
                        <label
                          htmlFor="password"
                          className="hp-label"
                        >
                          Secret Incantation
                        </label>

                        <div className="input-group">
                          <span className="input-group-text hp-icon">
                            🗝️
                          </span>

                          <input
                            id="password"
                            type="password"
                            className="form-control hp-input"
                            placeholder="• • • • • • • •"
                            value={password}
                            onChange={(e) =>
                              setPassword(e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>

                      {/* OPTIONS */}
                      <div className="d-flex justify-content-between mb-4 hp-options">
                        <label className="hp-remember">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={rememberMe}
                            onChange={(e) => {
                              console.log(e.target.checked);
                              setRememberMe(e.target.checked);
                            }}
                          />

                          Remember me
                        </label>


                        <a href="" className="hp-forgot">
                          Forgot spell?
                        </a>
                      </div>

                      {/* BUTTON */}
                      <button
                        type="submit"
                        className={`btn btn-lg w-100 hp-btn ${
                          loading ? 'loading' : ''
                        } ${success ? 'success' : ''}`}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="d-inline-flex align-items-center">
                            <span
                              className="spinner-border spinner-border-sm me-2"
                              role="status"
                            />

                            Casting Morsmordre...
                          </span>
                        ) : success ? (
                          '✨ Welcome Back ✨'
                        ) : (
                          'Enter the Castle'
                        )}
                      </button>

                      {/* Divider */}
                      <div className="hp-google-divider my-4">
                        <span>OR</span>
                      </div>

                      {/* Google Login Button */}
                      <button
                        type="button"
                        className="btn w-100 hp-google-btn"
                        onClick={handleGoogleLogin}
                      >
                        <FontAwesomeIcon icon={faGoogle} />
                        Quick Apparation
                      </button>
                    </form>

                    {/* SIGNUP */}
                    <div className="hp-signup text-center mt-3">
                      Not yet sorted?{' '}
                      <a href="/register" className="hp-link">
                        Join Hogwarts
                      </a>
                    </div>
                  </div>

                  {/* HOUSE COLORS */}
                  <div className="hp-house-bar mt-2">
                    <div className="hp-house gryffindor" />
                    <div className="hp-house slytherin" />
                    <div className="hp-house ravenclaw" />
                    <div className="hp-house hufflepuff" />
                  </div>
                </div>

                {/* RIGHT SIDE QUOTE */}
                <div className="hp-quote text-center">
                  <p className="fst-italic mb-3">
                    &quot;Happiness can be found even in the darkest
                    of times, if one only remembers to turn on
                    the light.&quot;
                  </p>

                  <small className="hp-quote-author">
                    — Albus Dumbledore
                  </small>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}