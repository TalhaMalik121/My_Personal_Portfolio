import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "./lib/SmoothScroll";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Preloader, { introSkipped } from "./components/Preloader";

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Feeds the cursor position to any .spotlight element as --mx / --my. */
function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e) => {
      const el = e.target.closest?.(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export default function App() {
  const [skipIntro] = useState(introSkipped);
  const [ready, setReady] = useState(skipIntro);
  const onIntroDone = useCallback(() => setReady(true), []);
  useSpotlight();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll enabled={ready}>
        <div className="relative min-h-screen bg-background">
          {/* Film grain */}
          <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] opacity-[0.045] mix-blend-multiply" style={{ backgroundImage: GRAIN }} />

          {!skipIntro && <Preloader onDone={onIntroDone} />}
          <Cursor />
          <Navbar show={ready} />

          <main className="relative z-10">
            <Hero start={ready} />
            <Marquee />
            <About />
            <Education />
            <Skills />
            <Services />
            <Projects />
            <Contact />
          </main>

          <Footer />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
