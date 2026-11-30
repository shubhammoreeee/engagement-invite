import React, { useState, useEffect, useCallback } from "react";
import { audioManager } from "../utils/audioManager";

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Dock({ t }) {
  const isMr = t.lang === "mr";
  const [isPlaying, setIsPlaying] = useState(audioManager.isPlaying);

  useEffect(() => {
    const unsubscribe = audioManager.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  const handleMusicToggle = useCallback((e) => {
    e.preventDefault();
    audioManager.toggle();
  }, []);

  return (
    <nav className="kit-dock" aria-label="Quick actions" style={{ fontFamily: isMr ? "'Mukta', sans-serif" : "inherit", letterSpacing: isMr ? "normal" : "inherit" }}>
      <button className="pri" type="button" onClick={() => scrollTo("invitation-card")} style={{ letterSpacing: isMr ? "normal" : "inherit" }}>
        {isMr ? "पत्रिका" : "Card"}
      </button>
      <button type="button" onClick={() => scrollTo("date-time")} style={{ letterSpacing: isMr ? "normal" : "inherit" }}>
        {isMr ? "दिनांक" : "Date"}
      </button>
      <button type="button" onClick={() => scrollTo("venue")} style={{ letterSpacing: isMr ? "normal" : "inherit" }}>
        {isMr ? "स्थान" : "Venue"}
      </button>
      <button
        type="button"
        className={isPlaying ? "playing" : ""}
        onClick={handleMusicToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        style={{ letterSpacing: isMr ? "normal" : "inherit" }}
      >
        <span className="kit-eq">
          <i></i><i></i><i></i>
        </span>
        {isMr ? (isPlaying ? "संगीत सुरू" : "संगीत") : (isPlaying ? "Music ON" : "Music")}
      </button>
      <button type="button" data-share aria-label="Share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" />
        </svg>
      </button>
    </nav>
  );
}
