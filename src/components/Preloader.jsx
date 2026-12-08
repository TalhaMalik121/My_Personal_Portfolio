import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { EASE, EASE_IN_OUT } from "../lib/utils";

const SEEN_KEY = "mt-intro-seen";

/** True when the intro should be skipped (already shown this session, or reduced motion). */
export function introSkipped() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** Resolves once fonts and the hero portrait are ready (or after a safety timeout). */
function assetsReady() {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const portrait = new Promise((res) => {
    const img = new Image();
    img.onload = img.onerror = res;
    img.src = "/Img1.jpg";
  });
  const timeout = new Promise((res) => setTimeout(res, 3500));
  return Promise.race([Promise.all([fonts, portrait]), timeout]);
}

/**
 * Cinematic intro: the T. mark draws in, the name rises, a counter runs to 100,
 * then the whole panel lifts away like a curtain and hands over to the hero.
 */
export default function Preloader({ onDone }) {
  const progress = useMotionValue(0);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const barScale = useTransform(progress, [0, 100], [0, 1]);
  useMotionValueEvent(progress, "change", (v) => setCount(Math.round(v)));

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    let cancelled = false;
    (async () => {
      // run to 86 while assets load, then finish the last stretch together
      await Promise.all([animate(progress, 86, { duration: 1.5, ease: [0.65, 0, 0.35, 1] }), assetsReady()]);
      if (cancelled) return;
      await animate(progress, 100, { duration: 0.45, ease: EASE });
      if (cancelled) return;
      await new Promise((r) => setTimeout(r, 180));
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setLeaving(true);
      onDone?.();
    })();
    return () => {
      cancelled = true;
      document.documentElement.style.overflow = "";
    };
  }, [progress, onDone]);

  return (
    <motion.div
      aria-hidden
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={leaving ? { clipPath: "inset(0% 0% 100% 0%)" } : { clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.1, ease: EASE_IN_OUT }}
      onAnimationComplete={() => leaving && (document.documentElement.style.overflow = "")}
      className="theme-dark fixed inset-0 z-[200] flex flex-col bg-background text-ink"
      style={{ pointerEvents: leaving ? "none" : "auto" }}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(91,124,255,0.16),transparent)] blur-2xl" />

      <motion.div
        animate={leaving ? { y: "-12vh", opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_IN_OUT }}
        className="relative flex flex-1 flex-col items-center justify-center"
      >
        {/* Logo mark: the T draws itself, then the dot lands */}
        <svg viewBox="0 0 64 64" className="h-16 w-16 md:h-20 md:w-20">
          <motion.rect
            width="64"
            height="64"
            rx="16"
            fill="#1a1a1f"
            stroke="rgba(255,255,255,0.12)"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ transformOrigin: "32px 32px" }}
          />
          <motion.path
            d="M17 16 H45 V24 H35 V48 H27 V24 H21 Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="0.6"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{ pathLength: { duration: 1, ease: EASE_IN_OUT, delay: 0.2 }, fillOpacity: { duration: 0.5, delay: 0.95 } }}
          />
          <motion.rect
            x="39"
            y="40"
            width="8"
            height="8"
            rx="2"
            fill="#5b7cff"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 16, delay: 1.15 }}
          />
        </svg>

        <div className="mt-8 overflow-hidden">
          <motion.p
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            className="text-2xl font-medium tracking-tight md:text-3xl"
          >
            Muhammad <span className="text-serif-hl !text-ink">Talha</span>
          </motion.p>
        </div>
        <div className="mt-2 overflow-hidden">
          <motion.p
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.65 }}
            className="label"
          >
            AI Engineer &amp; Software Engineer
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom bar: label + counter + progress hairline */}
      <div className="container-x relative pb-8 md:pb-10">
        <div className="flex items-end justify-between">
          <span className="label">Portfolio ©{new Date().getFullYear()}</span>
          <span className="text-[clamp(3.5rem,10vw,8rem)] font-medium leading-[0.8] tracking-tightest tabular-nums">
            {count}
            <span className="text-serif-hl text-[0.5em]">%</span>
          </span>
        </div>
        <div className="mt-6 h-px w-full bg-line">
          <motion.div className="h-full origin-left bg-accent" style={{ scaleX: barScale }} />
        </div>
      </div>
    </motion.div>
  );
}

