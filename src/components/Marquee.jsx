import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * A row that drifts slowly and picks up a little speed with scroll velocity.
 * Eases to a near-stop on hover, and stays still for reduced-motion users.
 */
function VelocityRow({ children, baseVelocity = 1 }) {
  // Touch screens: a plain CSS loop (no hover state that can get stuck)
  const [touch] = useState(() => typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  if (touch) return <CssRow baseVelocity={baseVelocity}>{children}</CssRow>;
  return <JsRow baseVelocity={baseVelocity}>{children}</JsRow>;
}

function CssRow({ children, baseVelocity }) {
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <div
        className="flex flex-nowrap animate-marquee will-change-transform"
        style={{ "--marquee-duration": `${Math.round(45 / Math.abs(baseVelocity))}s`, animationDirection: baseVelocity < 0 ? "normal" : "reverse" }}
      >
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

function JsRow({ children, baseVelocity }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const factor = useTransform(smooth, [0, 1000], [0, 2], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);
  const hovered = useRef(false);
  const speed = useRef(1);
  const [still, setStill] = useState(false);

  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useAnimationFrame((_, delta) => {
    if (still) return;
    speed.current += ((hovered.current ? 0.15 : 1) - speed.current) * 0.06; // silky slow-down on hover
    let move = direction.current * baseVelocity * speed.current * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div
      className="flex overflow-hidden whitespace-nowrap"
      onPointerEnter={(e) => e.pointerType === "mouse" && (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      <motion.div style={{ x }} className="flex flex-nowrap will-change-transform">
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
