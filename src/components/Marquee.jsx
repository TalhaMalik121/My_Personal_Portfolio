import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useTransform } from "framer-motion";

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * A row that drifts slowly on its own and is pushed along by scrolling:
 * scroll down and it slides forward, scroll up and it slides back.
 * Works the same for a mouse wheel, trackpad or a finger on a phone.
 * Eases to a near-stop under a mouse cursor. On touch screens it runs as an
 * auto-playing carousel (a tap pauses / resumes it); with reduce-motion on it
 * still runs, just slower, on phones, and stays still on desktop.
 */
function VelocityRow({ children, baseVelocity = 1 }) {
  const trackRef = useRef(null);
  const baseX = useMotionValue(0); // position in % of the track width
  const { scrollY } = useScroll();
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const lastY = useRef(null);
  const direction = useRef(1); // flips with the last scroll direction
  const hovered = useRef(false);
  const speed = useRef(1);
  const paused = useRef(false);
  const [mode, setMode] = useState({ touch: false, reduced: false });

  useEffect(() => {
    setMode({
      touch: !window.matchMedia("(hover: hover) and (pointer: fine)").matches,
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  // Auto-play speed: brisker on phones so it clearly reads as a carousel
  const still = mode.reduced && !mode.touch;
  const autoSpeed = mode.touch ? (mode.reduced ? 1 : 2.2) : 1;

  useAnimationFrame((_, delta) => {
    if (still || paused.current) return;
    const y = scrollY.get();
    const dy = lastY.current === null ? 0 : y - lastY.current;
    lastY.current = y;
    if (dy > 0) direction.current = 1;
    else if (dy < 0) direction.current = -1;

    speed.current += ((hovered.current ? 0.15 : 1) - speed.current) * 0.06; // silky slow-down under the mouse
    // 1) gentle constant drift
    let move = direction.current * baseVelocity * autoSpeed * speed.current * (delta / 1000);
    // 2) scroll-linked push: ~0.6px of marquee travel per px scrolled
    const width = trackRef.current?.offsetWidth || 1;
    move += Math.sign(baseVelocity) * ((dy * 0.6) / width) * 100;
    baseX.set(baseX.get() + move);
  });

  return (
    <div
      className="flex overflow-hidden whitespace-nowrap"
      onPointerEnter={(e) => e.pointerType === "mouse" && (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
      onClick={() => mode.touch && (paused.current = !paused.current)}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex flex-nowrap will-change-transform">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const PHRASES = ["AI Engineering", "Machine Learning", "Deep Learning", "LLMs & NLP", "Computer Vision", "RAG Chatbots", "Agentic AI", "Full-Stack AI Apps"];
const TECH = [
  { name: "Python", icon: "/icons/python.svg" },
  { name: "TensorFlow", icon: "/icons/tensorflow.svg" },
  { name: "Keras", icon: "/icons/Keras.svg" },
  { name: "NumPy", icon: "/icons/numpy.svg" },
  { name: "Pandas", icon: "/icons/pandas.svg" },
  { name: "React", icon: "/icons/react.svg" },
  { name: "Tailwind", icon: "/icons/tailwind.svg" },
  { name: "Java", icon: "/icons/java.svg" },
  { name: "C++", icon: "/icons/c++.svg" },
  { name: "Git", icon: "/icons/git.svg" },
  { name: "Figma", icon: "/icons/figma.svg" },
];

export default function Marquee() {
  return (
    <section className="relative z-10 select-none border-y border-line py-10 md:py-14">
      {/* Same content for screen readers, without the motion */}
      <h2 className="sr-only">Focus areas and tools</h2>
      <p className="sr-only">
        {PHRASES.join(", ")}. Tools: {TECH.map((t) => t.name).join(", ")}.
      </p>

      <div aria-hidden>
        <VelocityRow baseVelocity={-1.1}>
          {PHRASES.map((p) => (
            <span key={p} className="flex items-center text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-none tracking-tightest text-ink">
              <span className="px-6 md:px-10">{p}</span>
              <span className="h-[0.14em] w-[0.14em] rounded-full bg-faint" />
            </span>
          ))}
        </VelocityRow>

        <div className="mt-6 md:mt-8">
          <VelocityRow baseVelocity={0.8}>
            {TECH.map((t) => (
              <span key={t.name} className="flex items-center gap-3 px-6 text-lg font-medium text-muted md:px-9 md:text-xl">
                <img src={t.icon} alt="" className="h-6 w-6 object-contain" />
                {t.name}
              </span>
            ))}
          </VelocityRow>
        </div>
      </div>
    </section>
  );
}
