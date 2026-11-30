import React from "react";

// Inline Ganpati mark for Gate crest — no external dependency
const GanpatiMark = ({ size = 48, style = {} }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 140"
    width={size}
    height={Math.round(size * 140 / 120)}
    style={{ display: "block", margin: "0 auto", ...style }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gm1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F4D98E"/>
        <stop offset="50%" stopColor="#D8BC8A"/>
        <stop offset="100%" stopColor="#A8865A"/>
      </linearGradient>
      <linearGradient id="gm2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F7E9B8"/>
        <stop offset="100%" stopColor="#C9A65A"/>
      </linearGradient>
    </defs>
    {/* Crown */}
    <path d="M60 2 L50 18 L40 10 L45 24 L35 20 L42 34 L78 34 L85 20 L75 24 L80 10 L70 18 Z" fill="url(#gm1)" opacity="0.95"/>
    <ellipse cx="60" cy="22" rx="5" ry="6" fill="url(#gm2)"/>
    <ellipse cx="45" cy="26" rx="3.5" ry="4" fill="url(#gm2)" opacity="0.85"/>
    <ellipse cx="75" cy="26" rx="3.5" ry="4" fill="url(#gm2)" opacity="0.85"/>
    {/* Ears */}
    <ellipse cx="22" cy="68" rx="20" ry="30" fill="url(#gm1)" opacity="0.9"/>
    <ellipse cx="98" cy="68" rx="20" ry="30" fill="url(#gm1)" opacity="0.9"/>
    <ellipse cx="22" cy="68" rx="13" ry="20" fill="url(#gm2)" opacity="0.4"/>
    <ellipse cx="98" cy="68" rx="13" ry="20" fill="url(#gm2)" opacity="0.4"/>
    {/* Head */}
    <ellipse cx="60" cy="68" rx="34" ry="38" fill="url(#gm1)"/>
    {/* Eyes */}
    <ellipse cx="47" cy="62" rx="5.5" ry="6" fill="#1a0f00" opacity="0.9"/>
    <ellipse cx="73" cy="62" rx="5.5" ry="6" fill="#1a0f00" opacity="0.9"/>
    <circle cx="49" cy="60" r="1.8" fill="white" opacity="0.9"/>
    <circle cx="75" cy="60" r="1.8" fill="white" opacity="0.9"/>
    {/* Tilak */}
    <ellipse cx="60" cy="54" rx="3" ry="2.5" fill="#A8865A"/>
    <ellipse cx="60" cy="54" rx="1.5" ry="1.2" fill="#F7E9B8"/>
    {/* Eyebrows */}
    <path d="M41 56 Q47 52 54 55" stroke="#7A5A30" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M66 55 Q73 52 79 56" stroke="#7A5A30" strokeWidth="2" strokeLinecap="round" fill="none"/>
    {/* Trunk curling right */}
    <path d="M54 78 Q48 90 44 100 Q42 110 50 112 Q58 114 62 108 Q66 102 70 100"
          stroke="url(#gm1)" strokeWidth="9" strokeLinecap="round" fill="none"/>
    <path d="M54 78 Q48 90 44 100 Q42 110 50 112 Q58 114 62 108 Q66 102 70 100"
          stroke="url(#gm2)" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5"/>
    {/* Modak */}
    <ellipse cx="71" cy="100" rx="8" ry="7" fill="url(#gm2)"/>
    <ellipse cx="71" cy="98" rx="5" ry="4" fill="#F7E9B8" opacity="0.6"/>
    {/* Cheeks */}
    <ellipse cx="34" cy="72" rx="8" ry="6" fill="#E8C87A" opacity="0.3"/>
    <ellipse cx="86" cy="72" rx="8" ry="6" fill="#E8C87A" opacity="0.3"/>
    {/* Om */}
    <text x="60" y="130" textAnchor="middle" fontFamily="serif" fontSize="18" fill="url(#gm1)" opacity="0.9">ॐ</text>
  </svg>
);

export default function Gate({ t, onOpen }) {
  const isMr = t.lang === "mr";
  const initials = t.basics.initials;

  const handleSkip = () => {
    const gate = document.getElementById("gate");
    if (gate) {
      gate.classList.add("done");
      if (window.DSIOpen) {
        window.DSIOpen.stopAll();
      }
    }
  };

  const handleEnter = () => {
    const gate = document.getElementById("gate");
    if (gate) {
      gate.classList.add("open");
      setTimeout(() => {
        gate.hidden = true;
        if (window.DSIOpen) window.DSIOpen.stopAll();
      }, 1200);
    }
    document.body.classList.remove("locked");
    document.body.classList.add("intro");
    if (onOpen) onOpen();
  };

  return (
    <div className="gate op" id="gate" role="dialog" aria-label="Engagement invitation">
      <div className="op-scene" aria-hidden="true">
        <div className="velvet"></div>
        <div className="spot"></div>
      </div>

      <div className="op-top">
        <small style={{ letterSpacing: isMr ? "normal" : "0.3em", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit" }}>
          {t.gate.kicker}
        </small>
        <p style={{ letterSpacing: isMr ? "normal" : "inherit", fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-d)" }}>
          {t.gate.line}
        </p>
      </div>

      <div className="op-ritual">
        <div className="rb op-touch" id="ringbox" tabIndex={0} role="button" aria-label="Lift the lid of the ring box">
          <div className="lining"><i></i></div>
          <div className="cushion"><i className="slit"></i></div>
          <div className="ring" aria-hidden="true">
            <i className="band"></i>
            <i className="gem"></i>
            <i className="glint g1"></i>
            <i className="glint g2"></i>
          </div>
          <div className="cushion-front"></div>
          <div className="base">
            <i className="seam"></i>
            <i className="clasp"></i>
          </div>
          <div className="lid">
            <i className="crest">
              <GanpatiMark size={36} style={{ filter: "drop-shadow(0 2px 6px rgba(216,188,138,0.6))" }} />
            </i>
          </div>
        </div>
      </div>

      <canvas className="op-fx" id="opFx" aria-hidden="true"></canvas>

      <div className="op-hint" id="opHint" aria-live="polite">
        <i aria-hidden="true"></i>
        <span style={{ letterSpacing: isMr ? "normal" : "inherit", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit" }}>
          {t.gate.hint}
        </span>
        <b className="op-prog" aria-hidden="true">
          <s style={{ width: "calc(var(--p) * 100%)" }}></s>
        </b>
      </div>

      <button className="op-skip" type="button" id="opSkip" onClick={handleSkip} style={{ letterSpacing: isMr ? "normal" : "inherit" }}>
        {t.gate.skip}
      </button>

      <div className="op-done" aria-live="polite">
        <div className="op-card">
          <div className="op-mono" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="57" />
              <circle cx="60" cy="60" r="50" />
            </svg>
            <GanpatiMark
              size={62}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -52%)",
                filter: "drop-shadow(0 3px 10px rgba(216,188,138,0.7))"
              }}
            />
          </div>
          <small style={{ letterSpacing: isMr ? "normal" : "0.3em", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit" }}>
            {t.gate.kicker}
          </small>
          <div style={{ textAlign: "center" }}>
            <h1
              className={isMr ? "deva-text" : ""}
              style={{
                background: "var(--gold)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                margin: "12px 0 8px",
                lineHeight: isMr ? 1.35 : 1.15,
                paddingTop: isMr ? "0.32em" : "0.1em",
                paddingBottom: "0.12em",
                letterSpacing: "normal",
                fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
                display: "inline-block"
              }}
            >
              {t.basics.groom} &amp; {t.basics.bride}
            </h1>
          </div>
          <div className="date" style={{ letterSpacing: isMr ? "normal" : "inherit", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit" }}>
            {t.basics.date_short}
          </div>
          <button className="enter" id="enter" type="button" onClick={handleEnter} style={{ letterSpacing: isMr ? "normal" : "0.22em", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit", fontWeight: isMr ? "700" : "inherit" }}>
            {t.gate.button}
          </button>
          <div className="op-sub" style={{ letterSpacing: isMr ? "normal" : "inherit", fontFamily: isMr ? "'Mukta', sans-serif" : "inherit" }}>
            {t.gate.done_hint}
          </div>
        </div>
      </div>

      <div className="op-flash" aria-hidden="true"></div>
    </div>
  );
}
