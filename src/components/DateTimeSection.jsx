import React, { useState, useEffect } from "react";
import { config } from "../data/invitation";
import ScratchCard from "./ScratchCard";

export default function DateTimeSection({ t }) {
  const isMr = t.lang === "mr";
  const targetTime = new Date(config.eventDateISO).getTime();

  const [isScratched, setIsScratched] = useState(() => {
    try {
      return sessionStorage.getItem("dsi_date_scratched") === "1";
    } catch {
      return false;
    }
  });

  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = Math.max(0, targetTime - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = Math.max(0, targetTime - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="count-sec" id="date-time" style={{ padding: "clamp(60px, 10vw, 90px) var(--pad)", background: "var(--deep)", color: "#F7F0E2" }}>
      <div className="wrap center">
        {/* Kicker with proper Marathi zero letter spacing */}
        <div
          className="kick center"
          style={{
            color: "#D8BC8A",
            letterSpacing: isMr ? "normal" : "0.3em",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: isMr ? "700" : "inherit",
            textTransform: isMr ? "none" : "uppercase"
          }}
        >
          {t.dateTime.kicker}
        </div>

        <h2 className="title" style={{ color: "#F7F0E2", margin: "6px 0 28px" }}>
          <span style={{ fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)", letterSpacing: isMr ? "normal" : "inherit" }}>
            {isScratched ? t.basics.date_text : (isMr ? "सोहळ्याची तारीख" : "The Big Date")}
          </span>
        </h2>

        {/* The Authentic Gold Foil Scratch Card to Reveal the Date */}
        <ScratchCard t={t} isMr={isMr} onRevealed={() => setIsScratched(true)} />

        {/* Live Countdown Timer — Unfolded & Connected */}
        <div
          style={{
            marginTop: "36px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(216, 188, 138, 0.2)"
          }}
        >
          <p
            style={{
              fontSize: "13px",
              letterSpacing: isMr ? "normal" : "0.25em",
              textTransform: isMr ? "none" : "uppercase",
              color: "#D8BC8A",
              marginBottom: "20px",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              fontWeight: isMr ? "600" : "400"
            }}
          >
            {t.dateTime.countdownTitle}
          </p>

          <div className="count" style={{ display: "flex", justifyContent: "center", gap: "clamp(12px, 5vw, 36px)", marginTop: "10px" }}>
            <div style={{ minWidth: "64px" }}>
              <b style={{ display: "block", fontFamily: "var(--f-d)", fontSize: "clamp(36px, 9vw, 56px)", fontWeight: "500", color: "#F4E6C8", lineHeight: 1 }}>
                {pad(timeLeft.days)}
              </b>
              <small
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.22em",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "rgba(247,240,226,0.7)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  fontWeight: isMr ? "600" : "inherit"
                }}
              >
                {isMr ? "दिवस" : "DAYS"}
              </small>
            </div>
            <div style={{ minWidth: "64px" }}>
              <b style={{ display: "block", fontFamily: "var(--f-d)", fontSize: "clamp(36px, 9vw, 56px)", fontWeight: "500", color: "#F4E6C8", lineHeight: 1 }}>
                {pad(timeLeft.hours)}
              </b>
              <small
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.22em",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "rgba(247,240,226,0.7)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  fontWeight: isMr ? "600" : "inherit"
                }}
              >
                {isMr ? "तास" : "HOURS"}
              </small>
            </div>
            <div style={{ minWidth: "64px" }}>
              <b style={{ display: "block", fontFamily: "var(--f-d)", fontSize: "clamp(36px, 9vw, 56px)", fontWeight: "500", color: "#F4E6C8", lineHeight: 1 }}>
                {pad(timeLeft.minutes)}
              </b>
              <small
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.22em",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "rgba(247,240,226,0.7)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  fontWeight: isMr ? "600" : "inherit"
                }}
              >
                {isMr ? "मिनिटे" : "MINUTES"}
              </small>
            </div>
            <div style={{ minWidth: "64px" }}>
              <b style={{ display: "block", fontFamily: "var(--f-d)", fontSize: "clamp(36px, 9vw, 56px)", fontWeight: "500", color: "#F4E6C8", lineHeight: 1 }}>
                {pad(timeLeft.seconds)}
              </b>
              <small
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.22em",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "rgba(247,240,226,0.7)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  fontWeight: isMr ? "600" : "inherit"
                }}
              >
                {isMr ? "सेकंद" : "SECONDS"}
              </small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
