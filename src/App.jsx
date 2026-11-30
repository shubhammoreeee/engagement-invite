import React, { useState, useEffect, useCallback } from "react";
import { invitation, config } from "./data/invitation";
import { audioManager } from "./utils/audioManager";

import LangToggle from "./components/LangToggle";
import MusicToggle from "./components/MusicToggle";
import FlowerShower from "./components/FlowerShower";
import Gate from "./components/Gate";
import Hero from "./components/Hero";
import InvitationCard from "./components/InvitationCard";
import DateTimeSection from "./components/DateTimeSection";
import Venue from "./components/Venue";
import Footer from "./components/Footer";
import Dock from "./components/Dock";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("invite_lang") || "en";
    } catch {
      return "en";
    }
  });

  const t = invitation[lang] || invitation.en;
  const isMr = lang === "mr";

  const handleToggleLang = useCallback((newLang) => {
    setLang(newLang);
    try {
      localStorage.setItem("invite_lang", newLang);
    } catch {}
  }, []);

  const handleOpen = useCallback(() => {
    // Start serene background music loop automatically on opening
    audioManager.start();
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.seo.title;
    document.body.classList.toggle("lang-mr", isMr);

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.content = t.seo.description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = t.seo.title;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = t.seo.description;
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.content = t.seo.image;

    // Build global WEDDING config for kit.js / wed.js
    window.WEDDING = {
      basics: t.basics,
      seo: t.seo,
      gate: t.gate,
      hero: t.hero,
      music: { enabled: true, preset: "flute", song: config.musicUrl || "" },
      branding: { credit: false },
    };

    const base = import.meta.env.BASE_URL;
    window.DSI_MODE = { demo: true, base, site: base, template: "ringbox" };

    if (!window.DSIKit || !window.DSIWed) return;

    const K = window.DSIKit;
    const Wed = window.DSIWed;
    const $ = K.$;

    // Wire up share button in dock
    const shareBtn = $("[data-share]");
    if (shareBtn) {
      shareBtn.onclick = () => {
        K.share(t.seo.title);
      };
    }

    // Scroll reveal observer
    setTimeout(() => {
      K.reveal();
    }, 100);

    // Opening ritual: 3D Ring Box swipe-up physics, sound effects and canvas sparkles
    Wed.ritual((O) => {
      const fx = O.fx($("#opFx"), {
        kind: "sparks",
        colors: ["#FFFFFF", "#F4E6C8", "#CFE3FF"],
        rain: 0.05,
        max: 40,
        r: 1.6,
      });
      const box = $("#ringbox");
      let glinted = false;

      O.drag(box, {
        axis: "y",
        dir: -1,
        dist: () => Math.min(window.innerHeight * 0.32, 240),
        playMs: 1300,
        snap: 0.4,
        onStart: () => {
          K.sfx("click");
        },
        onProgress: (p) => {
          if (p > 0.72 && !glinted) {
            glinted = true;
            const c = O.center(box.querySelector(".gem"));
            fx.burst(26, c[0], c[1], { explode: true, speed: 3.2, r: 1.8, life: 90, kind: "sparks" });
            K.sfx("chime");
          }
        },
        onDone: () => {
          const c = O.center(box.querySelector(".gem"));
          fx.burst(90, c[0], c[1], { explode: true, speed: 6, r: 2.2, life: 150, kind: "sparks" });
          fx.rain(0.07);
          setTimeout(() => {
            O.complete();
          }, 700);
        },
      });
    });
  }, [lang, t, isMr]);

  return (
    <>
      <LangToggle lang={lang} onToggle={handleToggleLang} />
      <MusicToggle isMr={isMr} />
      <Gate t={t} onOpen={handleOpen} />
      <main>
        <Hero t={t} />
        <InvitationCard t={t} />
        <DateTimeSection t={t} />
        <Venue t={t} />
        <Footer t={t} />
      </main>
      <Dock t={t} />
      <FlowerShower isMr={isMr} />
    </>
  );
}
