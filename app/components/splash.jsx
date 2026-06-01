"use client";

import { useEffect, useState } from "react";
import Splash from "../../public/images/map3.jpg";
import Image from "next/image";
import '../../styles/splash.css'

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasShownThisSession = sessionStorage.getItem("splashShown");

    if (!hasShownThisSession) {
      setIsVisible(true);

      const timer = setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem("splashShown", "true");
      }, 6000); 

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;


  return (
    <div className="splash-overlay">
      {/* Fullscreen Background Image */}
      <Image
        src={Splash}
        alt="splash"
        fill
        priority
        className="bg-image"
      />

      {/* Dark overlay */}
      <div className="overlay" />

      {/* Content */}
      <div className="content">
        <h1 className="fade-text ">
          I solemnly swear that I am up to no good
        </h1>
      </div>

  
    </div>
  );
}