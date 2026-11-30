import React from "react";

export default function LangToggle({ lang, onToggle }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "14px",
        left: "14px",
        zIndex: 99,
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "4px 10px",
        borderRadius: "999px",
        background: "rgba(14, 21, 38, 0.72)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: "1px solid rgba(216, 188, 138, 0.4)",
        color: "#F7F0E2",
        fontSize: "11px",
        letterSpacing: "0.08em",
        fontFamily: "Manrope, system-ui, sans-serif"
      }}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => onToggle("en")}
        style={{
          color: lang === "en" ? "#D8BC8A" : "rgba(247,240,226,0.6)",
          fontWeight: lang === "en" ? "700" : "400",
          background: "none",
          border: "none",
          padding: "2px 4px",
          cursor: "pointer"
        }}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <span style={{ opacity: 0.35, fontSize: "10px" }}>|</span>
      <button
        type="button"
        onClick={() => onToggle("mr")}
        style={{
          color: lang === "mr" ? "#D8BC8A" : "rgba(247,240,226,0.6)",
          fontWeight: lang === "mr" ? "700" : "400",
          background: "none",
          border: "none",
          padding: "2px 4px",
          cursor: "pointer",
          fontFamily: "'Noto Serif Devanagari', 'Mukta', serif"
        }}
        aria-pressed={lang === "mr"}
      >
        मराठी
      </button>
    </div>
  );
}
