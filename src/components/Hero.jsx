import React from "react";
import { asset } from "../utils/asset";

export default function Hero({ t }) {
  const isMr = t.lang === "mr";
  const heroImg = t.hero.image ? asset(t.hero.image) : asset("assets/hero-couple.jpg");

  return (
    <section className="hero" id="top">
      <div className="bgimg" aria-hidden="true">
        <img
          id="heroImg"
          alt={`${t.basics.groom} & ${t.basics.bride}`}
          src={heroImg}
          loading="eager"
        />
      </div>
      <div className="halo" aria-hidden="true"></div>
      <svg className="rings" viewBox="0 0 400 260" aria-hidden="true">
        <circle cx="150" cy="130" r="96" />
        <circle cx="250" cy="130" r="96" />
      </svg>
      <div className="in">
        <small
          className="kick"
          style={{
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            letterSpacing: isMr ? "normal" : "0.36em",
            fontWeight: isMr ? "700" : "inherit",
            textTransform: isMr ? "none" : "uppercase"
          }}
        >
          {t.hero.kicker}
        </small>
        <div>
          <div
            className={`names ${isMr ? "deva-text" : ""}`}
            style={{
              fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
              letterSpacing: isMr ? "normal" : "inherit"
            }}
          >
            {t.basics.groom}
          </div>
        </div>
        <div
          className="amp"
          style={{
            fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-s)",
            letterSpacing: isMr ? "normal" : "inherit"
          }}
        >
          {t.hero.joiner}
        </div>
        <div>
          <div
            className={`names ${isMr ? "deva-text" : ""}`}
            style={{
              fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
              letterSpacing: isMr ? "normal" : "inherit"
            }}
          >
            {t.basics.bride}
          </div>
        </div>
        <div
          className="said"
          style={{
            fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-s)",
            fontStyle: isMr ? "normal" : "italic",
            letterSpacing: isMr ? "normal" : "inherit",
            lineHeight: isMr ? 1.6 : 1.3
          }}
        >
          {t.hero.said}
        </div>
        <div
          className="when"
          style={{
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            letterSpacing: isMr ? "normal" : "0.34em",
            fontWeight: isMr ? "700" : "inherit",
            textTransform: isMr ? "none" : "uppercase"
          }}
        >
          {t.basics.date_text}
        </div>
        <div
          className="where"
          style={{
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            letterSpacing: isMr ? "normal" : "0.14em"
          }}
        >
          {t.basics.city}
        </div>
      </div>
      <div
        className="cue"
        style={{
          fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
          letterSpacing: isMr ? "normal" : "0.3em"
        }}
      >
        {t.hero.cue} ↓
      </div>
    </section>
  );
}
