import React, { useState } from "react";
import { asset } from "../utils/asset";

export default function InvitationCard({ t }) {
  const isMr = t.lang === "mr";
  const initials = t.basics.initials;
  const cardImg = asset(t.card.image);
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <section className="cert-sec" id="invitation-card" style={{ background: "var(--bg-2)", padding: "clamp(56px, 8vw, 84px) var(--pad)" }}>
      <div className="wrap">
        <div
          className="kick center rv"
          style={{
            letterSpacing: isMr ? "normal" : "0.3em",
            color: "var(--accent)",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: isMr ? "700" : "inherit",
            textTransform: isMr ? "none" : "uppercase"
          }}
        >
          {t.card.kicker}
        </div>
        <h2 className="title center rv" style={{ margin: "6px 0 20px" }}>
          <span style={{ fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)", letterSpacing: isMr ? "normal" : "inherit" }}>
            {t.card.title}
          </span>{" "}
          <em style={{ fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)", fontStyle: isMr ? "normal" : "italic", letterSpacing: isMr ? "normal" : "inherit" }}>
            {t.card.title_em}
          </em>
        </h2>

        <article
          className="cert rv"
          style={{
            maxWidth: "520px",
            margin: "0 auto",
            padding: "clamp(16px, 4vw, 28px)",
            background: "#FFFDF8",
            borderRadius: "16px",
            boxShadow: "0 24px 60px -15px rgba(20,27,46,0.22)",
            border: "1px solid rgba(154,122,69,0.3)"
          }}
        >
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid rgba(154,122,69,0.25)" }}>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.2em",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "var(--accent)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  fontWeight: isMr ? "600" : "500"
                }}
              >
                {t.card.blessing}
              </span>
              <b
                style={{
                  fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
                  fontSize: "clamp(18px, 4vw, 24px)",
                  color: "var(--ink)",
                  fontWeight: isMr ? "400" : "600",
                  letterSpacing: isMr ? "normal" : "inherit"
                }}
              >
                {t.basics.groom} &amp; {t.basics.bride}
              </b>
            </div>
            <div style={{ textAlign: "right" }}>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: isMr ? "normal" : "0.15em",
                  color: "var(--ink-2)",
                  textTransform: isMr ? "none" : "uppercase",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
                }}
              >
                {t.basics.date_short}
              </span>
            </div>
          </header>

          <div
            onClick={() => setZoomOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Click to enlarge invitation card"
            style={{
              position: "relative",
              margin: "18px 0",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(20,27,46,0.12)",
              border: "1px solid rgba(154,122,69,0.2)",
              background: "#FAF5EE",
              cursor: "zoom-in"
            }}
          >
            <img
              src={cardImg}
              alt={t.card.alt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                objectFit: "contain",
                transition: "transform 0.3s ease"
              }}
              loading="eager"
            />
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                background: "rgba(14,21,38,0.72)",
                color: "#F7F0E2",
                padding: "5px 10px",
                borderRadius: "6px",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                backdropFilter: "blur(4px)"
              }}
            >
              🔍 {isMr ? "मोठे करून पाहा" : "Tap to zoom"}
            </div>
          </div>

          <footer style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "12px", borderTop: "1px solid rgba(154,122,69,0.2)" }}>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  display: "block",
                  fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)",
                  fontSize: "15px",
                  color: "var(--accent)",
                  letterSpacing: isMr ? "normal" : "inherit"
                }}
              >
                {t.basics.date_text}
              </span>
              <small
                style={{
                  fontSize: "12px",
                  color: "var(--ink-2)",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
                  letterSpacing: isMr ? "normal" : "inherit"
                }}
              >
                {t.basics.time_text}
              </small>
            </div>
            <i className="seal" aria-hidden="true" style={{ width: "54px", height: "54px", flexShrink: 0 }}>
              <span
                className="op-ini"
                style={{
                  fontSize: isMr ? "14px" : "16px",
                  fontWeight: "600",
                  color: "#5E4520",
                  fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                  letterSpacing: "normal"
                }}
              >
                {initials}
              </span>
            </i>
          </footer>
        </article>

        {/* Visible Quick Actions */}
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "18px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(216, 188, 138, 0.16)",
              border: "1px solid rgba(216, 188, 138, 0.5)",
              color: "#5E4520",
              fontSize: "12.5px",
              fontWeight: "600",
              cursor: "pointer",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
            }}
          >
            🔍 {isMr ? "पत्रिका मोठी करा (Zoom)" : "View Full Card"}
          </button>
          <a
            href={cardImg}
            download="Abhishek-Ankita-Engagement-Invitation.png"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "var(--deep)",
              color: "#F4E6C8",
              fontSize: "12.5px",
              fontWeight: "600",
              textDecoration: "none",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
            }}
          >
            📥 {isMr ? "पत्रिका डाउनलोड करा" : "Download Card"}
          </a>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(10, 15, 28, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            animation: "fadeIn 0.25s ease"
          }}
        >
          <div style={{ position: "relative", maxWidth: "min(92vw, 680px)", maxHeight: "90vh" }} onClick={(e) => e.stopPropagation()}>
            <img
              src={cardImg}
              alt={t.card.alt}
              style={{
                width: "100%",
                maxHeight: "82vh",
                objectFit: "contain",
                borderRadius: "12px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
                border: "2px solid #D8BC8A"
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}>
              <a
                href={cardImg}
                download="Abhishek-Ankita-Engagement-Invitation.png"
                style={{
                  padding: "8px 18px",
                  borderRadius: "999px",
                  background: "var(--gold)",
                  color: "#18233C",
                  fontWeight: "700",
                  fontSize: "13px",
                  textDecoration: "none",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
                }}
              >
                📥 {isMr ? "पत्रिका डाउनलोड करा" : "Download Card"}
              </a>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.15)",
                  color: "#FFF",
                  border: "1px solid rgba(255,255,255,0.3)",
                  fontSize: "13px",
                  cursor: "pointer",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
                }}
              >
                ✕ {isMr ? "बंद करा" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
