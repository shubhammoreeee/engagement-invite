import React, { useRef, useEffect, useState } from "react";

export default function ScratchCard({ t, isMr, onRevealed }) {
  const cardRef = useRef(null);
  const foilRef = useRef(null);
  const dustRef = useRef(null);
  const toolRef = useRef(null);
  const onRevealedRef = useRef(onRevealed);
  onRevealedRef.current = onRevealed;

  const [revealed, setRevealed] = useState(() => {
    try {
      return sessionStorage.getItem("dsi_date_scratched") === "1";
    } catch {
      return false;
    }
  });

  const isDoneRef = useRef(revealed);

  const triggerReveal = () => {
    if (isDoneRef.current) return;
    isDoneRef.current = true;
    setRevealed(true);
    try {
      sessionStorage.setItem("dsi_date_scratched", "1");
    } catch {}

    const card = cardRef.current;
    if (card) {
      card.classList.add("done");
      card.classList.remove("touching");
    }

    if (window.DSIKit && window.DSIKit.sfx) {
      window.DSIKit.sfx("chime");
    }
    if (onRevealedRef.current) {
      onRevealedRef.current();
    }
  };

  useEffect(() => {
    const card = cardRef.current;
    const foil = foilRef.current;
    const dust = dustRef.current;
    const tool = toolRef.current;
    if (!card || !foil || !dust) return;

    const ctx = foil.getContext("2d", { willReadFrequently: true });
    const dctx = dust.getContext("2d");
    if (!ctx || !dctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    let down = false;
    let last = null;
    let rubs = 0;

    const paintFoil = (w, h) => {
      // Luxurious metallic gold gradient
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#FBEFCB");
      g.addColorStop(0.24, "#D8BC8A");
      g.addColorStop(0.5, "#B8924A");
      g.addColorStop(0.76, "#D8BC8A");
      g.addColorStop(1, "#8E6A2C");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Gold shimmer flecks
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      for (let i = 0; i < 350; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
      }

      // Traditional Indian gold mandala ring pattern
      ctx.strokeStyle = "rgba(255, 248, 220, 0.35)";
      ctx.lineWidth = 1.2;
      for (let y = -20; y < h + 40; y += 34) {
        for (let x = ((y / 34) % 2) * 20 - 20; x < w + 40; x += 40) {
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Diagonal luminous gold sheen
      const sh = ctx.createLinearGradient(0, h, w, 0);
      sh.addColorStop(0, "rgba(255, 255, 255, 0)");
      sh.addColorStop(0.46, "rgba(255, 255, 255, 0.15)");
      sh.addColorStop(0.54, "rgba(255, 255, 255, 0.38)");
      sh.addColorStop(0.62, "rgba(255, 255, 255, 0.12)");
      sh.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sh;
      ctx.fillRect(0, 0, w, h);
    };

    const size = () => {
      const r = card.getBoundingClientRect();
      if (!r.width) return;
      w = r.width;
      h = r.height;
      foil.width = Math.round(w * dpr);
      foil.height = Math.round(h * dpr);
      dust.width = Math.round(w * dpr);
      dust.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      paintFoil(w, h);
    };

    if (!isDoneRef.current) {
      size();
    }

    const resizeHandler = () => {
      if (!down && !isDoneRef.current) size();
    };
    window.addEventListener("resize", resizeHandler, { passive: true });

    // Sparkle dust physics
    const bits = [];
    let running = false;

    const puff = (x, y) => {
      const colors = ["#FFFFFF", "#FBEFCB", "#D7B269", "#E8C882"];
      for (let i = 0; i < 4; i++) {
        bits.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 3,
          vy: -Math.random() * 2.5 - 0.6,
          r: 1.2 + Math.random() * 2.4,
          a: 1,
          c: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      if (!running) {
        running = true;
        requestAnimationFrame(step);
      }
    };

    const step = () => {
      dctx.clearRect(0, 0, w, h);
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.14;
        b.a -= 0.026;
        if (b.a <= 0) {
          bits.splice(i, 1);
          continue;
        }
        dctx.globalAlpha = b.a;
        dctx.fillStyle = b.c;
        dctx.beginPath();
        dctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        dctx.fill();
      }
      dctx.globalAlpha = 1;
      if (bits.length) {
        requestAnimationFrame(step);
      } else {
        running = false;
      }
    };

    const getPos = (e) => {
      const r = card.getBoundingClientRect();
      const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
      return [clientX - r.left, clientY - r.top];
    };

    const rub = (a, b) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 54;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b[0], b[1], 27, 0, Math.PI * 2);
      ctx.fill();
    };

    const checkCleared = () => {
      try {
        const d = ctx.getImageData(0, 0, foil.width, foil.height).data;
        let gone = 0;
        let tot = 0;
        for (let i = 3; i < d.length; i += 4 * 31) {
          tot++;
          if (d[i] < 60) gone++;
        }
        return tot ? gone / tot : 1;
      } catch {
        return 1;
      }
    };

    // POINTER & TOUCH HANDLERS (zero React re-renders during scratching)
    const onStart = (e) => {
      if (isDoneRef.current) return;
      down = true;
      last = getPos(e);
      rub(last, last);
      puff(last[0], last[1]);
      card.classList.add("touching");
      if (tool) {
        tool.style.left = `${last[0]}px`;
        tool.style.top = `${last[1]}px`;
      }
      if (e.pointerId && card.setPointerCapture) {
        try {
          card.setPointerCapture(e.pointerId);
        } catch {}
      }
    };

    const onMove = (e) => {
      if (isDoneRef.current) return;
      const p = getPos(e);
      if (tool) {
        tool.style.left = `${p[0]}px`;
        tool.style.top = `${p[1]}px`;
      }
      if (!down) return;
      if (e.cancelable && e.type.startsWith("touch")) {
        e.preventDefault();
      }
      rub(last, p);
      puff(p[0], p[1]);
      last = p;
      rubs++;
      if (rubs % 3 === 0 && checkCleared() >= 0.16) {
        triggerReveal();
      }
    };

    const onEnd = () => {
      if (!down) return;
      down = false;
      card.classList.remove("touching");
      if (!isDoneRef.current && (checkCleared() >= 0.15 || rubs >= 4)) {
        triggerReveal();
      }
    };

    // Attach native event listeners
    card.addEventListener("pointerdown", onStart);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onEnd);
    card.addEventListener("pointercancel", onEnd);
    card.addEventListener("pointerleave", onEnd);

    // Touch support for older Android / iOS browsers
    card.addEventListener("touchstart", onStart, { passive: true });
    card.addEventListener("touchmove", onMove, { passive: false });
    card.addEventListener("touchend", onEnd, { passive: true });

    return () => {
      window.removeEventListener("resize", resizeHandler);
      card.removeEventListener("pointerdown", onStart);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onEnd);
      card.removeEventListener("pointercancel", onEnd);
      card.removeEventListener("pointerleave", onEnd);
      card.removeEventListener("touchstart", onStart);
      card.removeEventListener("touchmove", onMove);
      card.removeEventListener("touchend", onEnd);
    };
  }, []);

  return (
    <div className={`sd ${revealed ? "open" : ""}`} style={{ maxWidth: "520px", margin: "0 auto 28px" }}>
      <div
        ref={cardRef}
        className={`sd-card ${revealed ? "done" : ""}`}
        data-mat="gold"
        role="button"
        tabIndex={0}
        onClick={() => {
          if (!revealed) triggerReveal();
        }}
        aria-label={isMr ? "तारीख पाहण्यासाठी सोनेरी पान खरवडा किंवा टॅप करा" : "Scratch or tap to reveal the engagement date"}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16/9",
          minHeight: "220px",
          borderRadius: "18px",
          overflow: "hidden",
          background: "#FFFDF8",
          boxShadow: "0 24px 60px -20px rgba(0,0,0,0.45), 0 0 0 1px rgba(216, 188, 138, 0.4)",
          touchAction: "none",
          isolation: "isolate",
          cursor: revealed ? "default" : "grab"
        }}
      >
        {/* Underneath: The Revealed Date Block */}
        <div
          className="sd-under"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            alignContent: "center",
            justifyItems: "center",
            gap: "6px",
            padding: "20px 16px",
            textAlign: "center",
            color: "var(--ink)",
            background: "#FFFDF8"
          }}
        >
          <div
            style={{
              fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)",
              fontSize: "14px",
              letterSpacing: isMr ? "normal" : "0.3em",
              textTransform: isMr ? "none" : "uppercase",
              color: "var(--ink-2)",
              marginBottom: "2px"
            }}
          >
            {t.dateTime.month} {t.dateTime.year}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(12px, 4vw, 22px)", width: "100%", maxWidth: "380px" }}>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: "1px", background: "var(--ink)", opacity: 0.35, marginBottom: "6px" }}></div>
              <span
                style={{
                  fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-b)",
                  fontSize: "clamp(11px, 2.8vw, 13px)",
                  fontWeight: "700",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "var(--ink)",
                  letterSpacing: isMr ? "normal" : "0.18em"
                }}
              >
                {t.dateTime.weekday}
              </span>
              <div style={{ height: "1px", background: "var(--ink)", opacity: 0.35, marginTop: "6px" }}></div>
            </div>

            <div
              style={{
                fontFamily: isMr ? "'Rozha One', 'Mukta', serif" : "var(--f-d)",
                fontSize: "clamp(54px, 14vw, 82px)",
                fontWeight: "600",
                lineHeight: 0.95,
                color: "var(--ink)",
                padding: "0 4px"
              }}
            >
              {t.dateTime.day}
            </div>

            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: "1px", background: "var(--ink)", opacity: 0.35, marginBottom: "6px" }}></div>
              <span
                style={{
                  display: "block",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-b)",
                  fontSize: "clamp(10px, 2.5vw, 12px)",
                  fontWeight: "700",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "var(--ink)",
                  letterSpacing: isMr ? "normal" : "0.1em"
                }}
              >
                {t.dateTime.time}
              </span>
              <span
                style={{
                  display: "block",
                  fontFamily: isMr ? "'Mukta', sans-serif" : "var(--f-b)",
                  fontSize: "clamp(9px, 2.2vw, 11px)",
                  fontWeight: "600",
                  textTransform: isMr ? "none" : "uppercase",
                  color: "var(--ink-2)",
                  letterSpacing: isMr ? "normal" : "0.08em"
                }}
              >
                {t.dateTime.timeNote}
              </span>
              <div style={{ height: "1px", background: "var(--ink)", opacity: 0.35, marginTop: "6px" }}></div>
            </div>
          </div>

          <div
            style={{
              marginTop: "6px",
              fontSize: "12px",
              color: "var(--accent)",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              fontWeight: "600",
              letterSpacing: isMr ? "normal" : "0.12em"
            }}
          >
            📍 {t.venue.hall}
          </div>
        </div>

        {/* Scratch Canvas Layers */}
        <canvas ref={foilRef} className="sd-foil" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: revealed ? "none" : "block" }} />
        <canvas ref={dustRef} className="sd-dust" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />

        {/* Floating Hint on Gold Leaf */}
        {!revealed && (
          <div
            className="sd-hint"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: "14px",
              textAlign: "center",
              pointerEvents: "none",
              fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
              fontWeight: "700",
              fontSize: "12px",
              letterSpacing: isMr ? "normal" : "0.22em",
              textTransform: isMr ? "none" : "uppercase",
              color: "rgba(58, 38, 12, 0.9)",
              textShadow: "0 1px 4px rgba(255, 248, 226, 0.7)"
            }}
          >
            {isMr ? "✨ तारीख पाहण्यासाठी खरवडा किंवा टॅप करा ✨" : "✨ Scratch or tap to reveal date ✨"}
          </div>
        )}

        {/* Floating Gold Coin Tool */}
        {!revealed && (
          <div ref={toolRef} className="sd-tool" aria-hidden="true" style={{ fontSize: "20px" }}>
            🪙
          </div>
        )}
      </div>

      {/* Fallback button */}
      {!revealed && (
        <button
          type="button"
          className="sd-reveal"
          onClick={triggerReveal}
          style={{
            background: "none",
            border: "none",
            color: "#D8BC8A",
            textDecoration: "underline",
            cursor: "pointer",
            fontSize: "13px",
            marginTop: "12px",
            letterSpacing: isMr ? "normal" : "0.05em",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: "600"
          }}
        >
          {isMr ? "📅 तारीख दाखवा (Tap to reveal)" : "📅 Can't scratch? Tap to reveal date"}
        </button>
      )}
    </div>
  );
}
