import React, { useState, useEffect } from "react";
import { audioManager } from "../utils/audioManager";

export default function MusicToggle({ isMr }) {
  const [isPlaying, setIsPlaying] = useState(audioManager.isPlaying);

  useEffect(() => {
    // Subscribe directly to audioManager for instant, synchronized state
    const unsubscribe = audioManager.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsubscribe;
  }, []);

  const handleToggle = (e) => {
    e.stopPropagation();
    audioManager.toggle();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "14px",
        right: "14px",
        zIndex: 99
      }}
    >
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "6px 14px",
          borderRadius: "999px",
          background: isPlaying ? "rgba(216, 188, 138, 0.28)" : "rgba(14, 21, 38, 0.76)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: isPlaying ? "1px solid #D8BC8A" : "1px solid rgba(216, 188, 138, 0.4)",
          color: isPlaying ? "#D8BC8A" : "rgba(247, 240, 226, 0.8)",
          fontSize: "11px",
          letterSpacing: isMr ? "normal" : "0.06em",
          fontFamily: isMr ? "'Mukta', sans-serif" : "Manrope, system-ui, sans-serif",
          cursor: "pointer",
          boxShadow: isPlaying ? "0 0 14px rgba(216,188,138,0.35)" : "none",
          transition: "all 0.25s ease"
        }}
      >
        {/* Animated equalizer bars */}
        <span
          style={{
            display: "inline-flex",
            alignItems: "flex-end",
            gap: "2px",
            height: "12px",
            width: "12px"
          }}
          aria-hidden="true"
        >
          <span
            style={{
              width: "2px",
              height: isPlaying ? "100%" : "30%",
              background: "currentColor",
              borderRadius: "1px",
              animation: isPlaying ? "eq1 0.7s infinite alternate ease-in-out" : "none"
            }}
          />
          <span
            style={{
              width: "2px",
              height: isPlaying ? "75%" : "50%",
              background: "currentColor",
              borderRadius: "1px",
              animation: isPlaying ? "eq2 0.5s infinite alternate ease-in-out 0.2s" : "none"
            }}
          />
          <span
            style={{
              width: "2px",
              height: isPlaying ? "90%" : "40%",
              background: "currentColor",
              borderRadius: "1px",
              animation: isPlaying ? "eq3 0.6s infinite alternate ease-in-out 0.4s" : "none"
            }}
          />
        </span>
        <span style={{ fontWeight: isPlaying ? "700" : "500" }}>
          {isMr ? (isPlaying ? "संगीत सुरु" : "संगीत") : (isPlaying ? "Music ON" : "Music")}
        </span>
      </button>

      <style>{`
        @keyframes eq1 { 0% { height: 25%; } 100% { height: 100%; } }
        @keyframes eq2 { 0% { height: 100%; } 100% { height: 30%; } }
        @keyframes eq3 { 0% { height: 40%; } 100% { height: 95%; } }
      `}</style>
    </div>
  );
}
