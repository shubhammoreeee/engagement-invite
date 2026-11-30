import React from "react";
import { asset } from "../utils/asset";

export default function Footer({ t }) {
  const isMr = t.lang === "mr";

  return (
    <footer
      className="finale"
      style={{
        position: "relative",
        background: "radial-gradient(ellipse 80% 60% at 50% 35%, #18233C 0%, #0A0F1C 100%)",
        color: "#F7F0E2",
        padding: "clamp(64px, 10vw, 100px) var(--pad) 80px",
        textAlign: "center",
        overflow: "hidden"
      }}
    >
      <div className="in wrap" style={{ maxWidth: "600px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Ganesh mark */}
        <div style={{ marginBottom: "20px" }}>
          <img
            src={asset("assets/brand/ganesh-mark.svg")}
            alt="Ganesha blessing"
            width="56"
            height="65"
            style={{ margin: "0 auto", opacity: 0.95, filter: "drop-shadow(0 4px 16px rgba(216,188,138,0.45))" }}
          />
        </div>

        {/* Ganesh Blessing */}
        <div
          style={{
            display: "inline-block",
            padding: "4px 16px",
            borderRadius: "999px",
            background: "rgba(216,188,138,0.12)",
            border: "1px solid rgba(216,188,138,0.3)",
            fontSize: "12px",
            letterSpacing: isMr ? "normal" : "0.22em",
            textTransform: isMr ? "none" : "uppercase",
            color: "#D8BC8A",
            marginBottom: "18px",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: isMr ? "600" : "500"
          }}
        >
          {t.footer.blessing}
        </div>

        {/* Couple Names — Gold gradient with ample headroom for Devanagari ascenders */}
        <div style={{ textAlign: "center" }}>
          <h2
            className={isMr ? "deva-text" : ""}
            style={{
              fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
              fontSize: isMr ? "clamp(34px, 8.5vw, 68px)" : "clamp(42px, 10vw, 76px)",
              fontWeight: "400",
              letterSpacing: "normal",
              lineHeight: isMr ? 1.35 : 1.1,
              margin: "0 0 10px",
              background: "var(--gold)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              paddingTop: isMr ? "0.32em" : "0.1em",
              paddingBottom: "0.15em",
              display: "inline-block"
            }}
          >
            {t.basics.groom} &amp; {t.basics.bride}
          </h2>
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "14px",
            letterSpacing: isMr ? "normal" : "0.22em",
            textTransform: isMr ? "none" : "uppercase",
            color: "#D8BC8A",
            marginBottom: "8px",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: isMr ? "600" : "400"
          }}
        >
          {t.footer.subtitle}
        </p>

        <p
          style={{
            fontSize: "13px",
            letterSpacing: isMr ? "normal" : "0.14em",
            color: "rgba(247,240,226,0.65)",
            marginBottom: "24px",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
          }}
        >
          {t.footer.dateLine}
        </p>

        {/* Gold ornamental divider */}
        <div className="orn" style={{ margin: "20px auto 28px", maxWidth: "260px", color: "rgba(216,188,138,0.6)" }}>
          <i></i>
        </div>

        {/* Heartfelt note */}
        <p
          style={{
            fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-d)",
            fontStyle: isMr ? "normal" : "italic",
            fontSize: "clamp(16px, 3.8vw, 21px)",
            color: "#F7F0E2",
            lineHeight: 1.65,
            maxWidth: "44ch",
            margin: "0 auto 20px",
            letterSpacing: "normal"
          }}
        >
          "{t.footer.note}"
        </p>

        <p
          style={{
            fontSize: "12px",
            letterSpacing: isMr ? "normal" : "0.2em",
            textTransform: isMr ? "none" : "uppercase",
            color: "#D8BC8A",
            opacity: 0.85,
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
          }}
        >
          — {t.footer.signoff} —
        </p>
      </div>
    </footer>
  );
}
