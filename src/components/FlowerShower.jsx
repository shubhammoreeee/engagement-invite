import React, { useState, useEffect, useRef, useCallback } from "react";

export default function FlowerShower({ isMr }) {
  const canvasRef = useRef(null);
  const [blessingCount, setBlessingCount] = useState(() => {
    try {
      return parseInt(localStorage.getItem("dsi_blessings") || "108", 10);
    } catch {
      return 108;
    }
  });
  const [showToast, setShowToast] = useState(false);

  // Both ambient and burst particles
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);

  const colors = [
    { r: 238, g: 82, b: 118 },   // Soft rose petal pink
    { r: 218, g: 44, b: 86 },    // Deep Indian rose
    { r: 255, g: 153, b: 0 },    // Auspicious Marigold orange (झेंडू)
    { r: 255, g: 196, b: 18 },   // Golden Marigold yellow
    { r: 247, g: 232, b: 168 },  // Sacred Akshata rice
    { r: 216, g: 188, b: 138 }   // Shimmering gold foil
  ];

  // Spawn an ambient drifting petal that recycles when it falls off screen
  const createAmbientPetal = (w, h, randomY = true) => {
    const isAkshata = Math.random() < 0.25;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -30 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 0.8 + Math.random() * 1.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      swaySpeed: 0.015 + Math.random() * 0.025,
      swayOffset: Math.random() * Math.PI * 2,
      size: isAkshata ? 2.2 + Math.random() * 1.8 : 7 + Math.random() * 9,
      aspect: isAkshata ? 0.35 : 0.65 + Math.random() * 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.6 + Math.random() * 0.35,
      isAkshata,
      isAmbient: true
    };
  };

  // Trigger burst of celebration petals
  const spawnBurst = useCallback((count = 60) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;

    for (let i = 0; i < count; i++) {
      const isAkshata = Math.random() < 0.3;
      particlesRef.current.push({
        x: Math.random() * w,
        y: -20 - Math.random() * 100,
        vx: (Math.random() - 0.5) * 3.5,
        vy: 2.5 + Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.08,
        swaySpeed: 0.02 + Math.random() * 0.04,
        swayOffset: Math.random() * Math.PI * 2,
        size: isAkshata ? 2.5 + Math.random() * 2 : 9 + Math.random() * 12,
        aspect: isAkshata ? 0.35 : 0.6 + Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: 0.85 + Math.random() * 0.15,
        isAkshata,
        isAmbient: false
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize 24 continuous ambient drifting petals
    particlesRef.current = [];
    const ambientCount = window.innerWidth < 600 ? 18 : 28;
    for (let i = 0; i < ambientCount; i++) {
      particlesRef.current.push(createAmbientPetal(canvas.width, canvas.height, true));
    }

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * p.swaySpeed + p.swayOffset) * 1.2;
        p.rot += p.vrot;

        // Recycle ambient petals back to the top for continuous endless shower
        if (p.y > canvas.height + 40) {
          if (p.isAmbient) {
            list[i] = createAmbientPetal(canvas.width, canvas.height, false);
          } else {
            list.splice(i, 1);
          }
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, p.aspect);

        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = `rgb(${p.color.r}, ${p.color.g}, ${p.color.b})`;

        ctx.beginPath();
        if (p.isAkshata) {
          ctx.ellipse(0, 0, p.size * 0.8, p.size * 2, 0, 0, Math.PI * 2);
        } else {
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size, p.size * 0.5, 0, p.size);
          ctx.bezierCurveTo(-p.size, p.size * 0.5, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
        }
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const handleShower = () => {
    spawnBurst(70);
    const next = blessingCount + 1;
    setBlessingCount(next);
    try {
      localStorage.setItem("dsi_blessings", String(next));
    } catch {}

    if (window.DSIKit && window.DSIKit.sfx) {
      window.DSIKit.sfx("chime");
    }

    try {
      if (navigator.vibrate) navigator.vibrate([15, 30, 20]);
    } catch {}

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3200);
  };

  return (
    <>
      {/* Continuous Ambient Petal & Akshata Shower Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 9998
        }}
      />

      {/* Floating Action Pill */}
      <div
        style={{
          position: "fixed",
          bottom: "74px",
          right: "14px",
          zIndex: 80
        }}
      >
        <button
          type="button"
          onClick={handleShower}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "9px 16px",
            borderRadius: "999px",
            background: "linear-gradient(135deg, rgba(216,188,138,0.95) 0%, rgba(184,146,74,0.98) 100%)",
            color: "#0E1526",
            border: "1px solid rgba(255, 248, 220, 0.7)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.35), 0 0 16px rgba(216,188,138,0.45)",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: "700",
            letterSpacing: isMr ? "normal" : "0.04em",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            transition: "all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)"
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.92)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <span style={{ fontSize: "16px", animation: "bounce 2s infinite" }}>🌸</span>
          <span>{isMr ? "अक्षता व पुष्पवृष्टी" : "Shower Blessings"}</span>
          <span
            style={{
              background: "rgba(14,21,38,0.22)",
              padding: "2px 7px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: "800"
            }}
          >
            {blessingCount}
          </span>
        </button>
      </div>

      {/* Heartfelt Blessing Toast */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "124px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            background: "rgba(14, 21, 38, 0.94)",
            color: "#F7F0E2",
            border: "1px solid #D8BC8A",
            borderRadius: "999px",
            padding: "9px 22px",
            fontSize: "12.5px",
            letterSpacing: isMr ? "normal" : "0.02em",
            fontFamily: isMr ? "'Mukta', sans-serif" : "inherit",
            fontWeight: "600",
            boxShadow: "0 12px 32px rgba(0,0,0,0.5), 0 0 16px rgba(216,188,138,0.3)",
            backdropFilter: "blur(10px)",
            pointerEvents: "none",
            animation: "fadeIn 0.3s ease",
            textAlign: "center",
            whiteSpace: "nowrap"
          }}
        >
          {isMr ? "✨ अभिषेक आणि अंकिता यांना सुखी संसारासाठी मनःपूर्वक आशीर्वाद!" : "✨ Endless love & blessings to Abhishek & Ankita!"}
        </div>
      )}
    </>
  );
}
