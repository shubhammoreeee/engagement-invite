import React from "react";

export default function Venue({ t }) {
  const isMr = t.lang === "mr";

  const downloadICS = () => {
    const startUtc = "20261220T130000Z";
    const endUtc = "20261220T170000Z";
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Abhishek & Ankita//Engagement//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:abhishek-ankita-engagement-2026@invite`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART:${startUtc}`,
      `DTEND:${endUtc}`,
      `SUMMARY:${t.basics.groom} & ${t.basics.bride} - Engagement (Sakharpuda)`,
      `DESCRIPTION:Join us for the Engagement ceremony of ${t.basics.groom} & ${t.basics.bride} on Sunday, 20 December 2026 at 6:30 PM.\\nVenue: ${t.venue.hall}, ${t.venue.address}`,
      `LOCATION:${t.venue.hall}, ${t.venue.address}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "abhishek-ankita-engagement.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <section id="venue" style={{ background: "var(--bg)", padding: "clamp(60px, 9vw, 96px) var(--pad)" }}>
      <div className="wrap narrow center">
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
          {t.venue.kicker}
        </div>

        <h2 className="title center rv" style={{ margin: "6px 0 16px" }}>
          <span style={{ fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)", letterSpacing: isMr ? "normal" : "inherit" }}>
            {t.venue.title}
          </span>{" "}
          <em style={{ fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)", fontStyle: isMr ? "normal" : "italic", letterSpacing: isMr ? "normal" : "inherit" }}>
            {t.venue.title_em}
          </em>
        </h2>

        {/* Hall & Address Details Card */}
        <div
          className="rv"
          style={{
            maxWidth: "520px",
            margin: "0 auto 24px",
            background: "#FFFDF8",
            borderRadius: "14px",
            padding: "24px 20px",
            border: "1px solid rgba(154,122,69,0.3)",
            boxShadow: "0 10px 30px rgba(20,27,46,0.08)"
          }}
        >
          <div style={{ fontSize: "24px", marginBottom: "8px" }}>📍</div>
          <h3
            style={{
              fontFamily: isMr ? "'Rozha One', 'Tiro Devanagari Marathi', 'Mukta', serif" : "var(--f-d)",
              fontSize: "clamp(20px, 4.5vw, 26px)",
              color: "var(--ink)",
              marginBottom: "8px",
              fontWeight: isMr ? "400" : "600",
              letterSpacing: isMr ? "normal" : "inherit"
            }}
          >
            {t.venue.hall}
          </h3>
          <p
            style={{
              color: "var(--ink-2)",
              fontSize: "15px",
              lineHeight: "1.7",
              margin: 0,
              whiteSpace: "pre-line",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              letterSpacing: isMr ? "normal" : "inherit"
            }}
          >
            {t.venue.address}
          </p>
          <div
            style={{
              display: "inline-block",
              marginTop: "10px",
              fontSize: "12px",
              letterSpacing: isMr ? "normal" : "0.15em",
              textTransform: isMr ? "none" : "uppercase",
              color: "var(--accent)",
              fontWeight: "600",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit"
            }}
          >
            {t.venue.landmark}
          </div>
        </div>

        {/* Interactive Google Map Embed */}
        <div
          className="rv"
          style={{
            width: "100%",
            maxWidth: "540px",
            aspectRatio: "16/10",
            minHeight: "280px",
            margin: "0 auto",
            borderRadius: "14px",
            overflow: "hidden",
            border: "1px solid rgba(154,122,69,0.35)",
            boxShadow: "0 16px 40px rgba(20,27,46,0.15)",
            background: "var(--bg-2)"
          }}
        >
          <iframe
            title="Venue Location Map"
            src={t.venue.map_embed}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Action Buttons */}
        <div className="rv" style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap", marginTop: "24px" }}>
          <a
            className="btn"
            href={t.venue.map_link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              letterSpacing: isMr ? "normal" : "0.14em",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              fontWeight: isMr ? "700" : "inherit",
              padding: "12px 24px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
            }}
          >
            🧭 {t.venue.directions_label}
          </a>

          <button
            className="btn ghost"
            type="button"
            onClick={downloadICS}
            style={{
              cursor: "pointer",
              letterSpacing: isMr ? "normal" : "0.14em",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              fontWeight: isMr ? "700" : "inherit",
              padding: "12px 24px"
            }}
          >
            📅 {t.venue.calendar_label}
          </button>
        </div>
      </div>
    </section>
  );
}
