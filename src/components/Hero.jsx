import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Counter from "./ui/Counter";
import { useIsDesktop } from "../lib/useMediaQuery";
import Magnetic from "./Magnetic";
import DotGrid from "./ui/DotGrid";
import RollText from "./ui/RollText";
import { EASE, SOCIALS } from "../lib/utils";

const ROLES = ["RAG chatbots", "Agentic AI systems", "Computer vision models", "Deep learning pipelines", "Web & mobile apps"];

const SOCIAL_LINKS = [
  { label: "GitHub", href: SOCIALS.github },
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "Email", href: SOCIALS.email },
];

const line = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({ y: "0%", transition: { duration: 1.4, ease: EASE, delay: 0.15 + i * 0.12 } }),
};
const fade = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.2, ease: EASE, delay: 0.7 + i * 0.1 } }),
};

const STATS = [
  { value: 3, suffix: "+", label: "Years coding" },
  { value: 10, suffix: "+", label: "Projects" },
  { value: 4, suffix: "+", label: "AI apps" },
];

/** Circular text badge that spins constantly and speeds up with scroll. */
function ScrollBadge() {
  const rotate = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  useAnimationFrame((_, delta) => {
    const boost = Math.min(Math.abs(velocity.get()) / 60, 25);
    rotate.set(rotate.get() + (delta / 1000) * (14 + boost * 6));
  });
  const text = "SCROLL TO EXPLORE • OPEN TO WORK • ";

  return (
    <Magnetic strength={0.3}>
      <a href="#about" aria-label="Scroll to explore" className="group relative flex h-[104px] w-[104px] items-center justify-center">
        <motion.svg style={{ rotate }} viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <defs>
            <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="fill-muted font-mono text-[8.2px] uppercase tracking-[0.22em] transition-colors duration-500 group-hover:fill-ink">
            <textPath href="#badge-circle">{text}</textPath>
          </text>
        </motion.svg>
        <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-ink/15 text-ink transition-colors duration-500 group-hover:text-background">
          <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-ink transition-transform duration-500 ease-expo group-hover:scale-y-100" />
          <ArrowDown size={16} className="relative transition-transform duration-500 ease-expo group-hover:translate-y-0.5" />
        </span>
      </a>
    </Magnetic>
  );
}

/** Live local time in Pakistan, ticking every second. */
function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

/** Splits a word into letters whose weight swells as the cursor approaches. */
function WeightLetters({ text }) {
  return text.split("").map((c, i) => (
    <span key={i} data-wght>
      {c}
    </span>
  ));
}

function useProximityWeight(ref, { min = 500, max = 680, radius = 300 } = {}) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const letters = Array.from(root.querySelectorAll("[data-wght]"));
    const state = letters.map(() => min);
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let running = false;

    const tick = () => {
      let moving = false;
      letters.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - mouse.x, r.top + r.height / 2 - mouse.y);
        const t = Math.max(0, 1 - d / radius);
        const target = min + (max - min) * t * t * (3 - 2 * t);
        state[i] += (target - state[i]) * 0.12;
        if (Math.abs(target - state[i]) > 0.5) moving = true;
        el.style.fontVariationSettings = `"wght" ${state[i].toFixed(1)}`;
      });
      if (moving) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      kick();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      kick();
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, min, max, radius]);
}

export default function Hero({ start = true }) {
  const ref = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(t);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const nameY = useTransform(p, [0, 1], ["0%", "-28%"]);
  const line2X = useTransform(p, [0, 1], ["0%", "-8%"]);
  const line1X = useTransform(p, [0, 1], ["0%", "6%"]);
  const fadeOut = useTransform(p, [0, 0.7], [1, 0]);
  const imgScale = useTransform(p, [0, 1], [1, 1.2]);
  const portraitY = useTransform(p, [0, 1], ["0%", "-12%"]);

  const state = start ? "visible" : "hidden";

  // On touch screens (no hover) the portrait warms into colour once the intro settles
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => setWarm(true), 2200);
    return () => clearTimeout(t);
  }, [start]);
  const isDesktop = useIsDesktop();

  // Variable-font weight follows the cursor across the name
  const nameRef = useRef(null);
  useProximityWeight(nameRef);

  // Soft coloured light that trails the cursor
  const lx = useMotionValue(-1000);
  const ly = useMotionValue(-1000);
  const slx = useSpring(lx, { stiffness: 60, damping: 20 });
  const sly = useSpring(ly, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${slx}px ${sly}px, rgba(51,85,255,0.09), rgba(168,85,247,0.05) 40%, transparent 70%)`;
  // Portrait: 3D tilt + moving glare (desktop pointers only)
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const stx = useSpring(tx, { stiffness: 150, damping: 18, mass: 0.5 });
  const sty = useSpring(ty, { stiffness: 150, damping: 18, mass: 0.5 });
  const tiltY = useTransform(stx, [-0.5, 0.5], [-9, 9]);
  const tiltX = useTransform(sty, [-0.5, 0.5], [7, -7]);
  const gx = useTransform(stx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(sty, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 55%)`;
  const onTilt = (e) => {
    if (!isDesktop) return;
    const r = e.currentTarget.getBoundingClientRect();
    tx.set((e.clientX - r.left) / r.width - 0.5);
    ty.set((e.clientY - r.top) / r.height - 0.5);
  };
  const resetTilt = () => {
    tx.set(0);
    ty.set(0);
  };

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    lx.set(e.clientX - r.left);
    ly.set(e.clientY - r.top);
  };

  return (
    <section id="home" ref={ref} onMouseMove={onMove} className="relative flex flex-col overflow-hidden pb-14 pt-[4.75rem] lg:min-h-[100svh] lg:pb-8 lg:pt-24">
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <DotGrid className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_30%,transparent_85%)]" />
      {/* Soft accent wash + vignette */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(51,85,255,0.10),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.07),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(var(--bg))_96%)]" />

      <motion.div initial="hidden" animate={state} className="container-x relative z-10 flex flex-1 flex-col">
        {/* Meta row */}
        <motion.div style={isDesktop ? { opacity: fadeOut } : undefined} className="grid grid-cols-2 items-center gap-4 lg:grid-cols-12 lg:gap-6">
          <motion.span variants={fade} custom={0} className="label order-2 justify-self-end whitespace-nowrap sm:order-none sm:justify-self-auto lg:col-span-4">
            <span className="tabular-nums sm:hidden">
              PK&nbsp;·&nbsp;<span className="text-ink"><LocalTime /></span>
            </span>
            <span className="hidden sm:inline lg:hidden">Portfolio ©{new Date().getFullYear()}</span>
            <span className="hidden lg:inline">AI Engineer &amp; Software Engineer</span>
          </motion.span>
          <motion.span variants={fade} custom={1} className="label hidden lg:col-span-5 lg:block">
            Based in Pakistan&nbsp;&nbsp;·&nbsp;&nbsp;<span className="text-ink"><LocalTime /></span> PKT
          </motion.span>
          <motion.span
            variants={fade}
            custom={2}
            className="order-1 flex items-center gap-2 justify-self-start whitespace-nowrap rounded-full sm:order-none sm:justify-self-end border border-emerald-600/20 bg-emerald-500/10 py-1.5 pl-2.5 pr-3 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-800 lg:col-span-3 lg:text-[11px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </motion.span>
        </motion.div>

        {/* Name + portrait */}
        <div className="mt-auto grid grid-cols-12 items-end gap-x-4 gap-y-4 pt-5 sm:gap-x-8 sm:pt-6 sm:gap-y-8 lg:gap-6 lg:pt-8">
          <motion.h1
            ref={nameRef}
            style={isDesktop ? { y: nameY } : undefined}
            className="relative z-10 order-2 col-span-12 mt-1 flex flex-wrap sm:order-none sm:mt-0 gap-x-[0.24em] text-[clamp(2.3rem,10.4vw,6rem)] font-medium leading-[0.92] tracking-tightest lg:col-span-8 lg:block lg:text-[clamp(3.6rem,11vw,11rem)]"
          >
            <span className="sr-only">Muhammad Talha, AI Engineer: machine learning, LLMs, RAG and computer vision</span>
            <motion.span aria-hidden style={isDesktop ? { x: line1X } : undefined} className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={line} custom={0} className="text-silver -ml-[0.07em] block">
                <WeightLetters text="Muhammad" />
              </motion.span>
            </motion.span>
            <motion.span aria-hidden style={isDesktop ? { x: line2X } : undefined} className="flex items-end gap-6 overflow-hidden pb-[0.06em] lg:gap-10">
              <motion.span variants={line} custom={1} className="text-silver -ml-[0.05em] block">
                <WeightLetters text="Talha" />
                <span className="text-accent">.</span>
              </motion.span>
              <motion.span
                variants={fade}
                custom={1}
                className="mb-[0.2em] hidden border-l border-line pl-5 font-mono text-[12px] font-normal uppercase leading-relaxed tracking-[0.18em] text-muted lg:block"
              >
                AI Engineering
                <br />
                <span className="text-ink">+ Software Engineering</span>
              </motion.span>
            </motion.span>
          </motion.h1>

          {/* Portrait — rounded square */}
          <motion.div style={isDesktop ? { y: portraitY } : undefined} className="order-1 col-span-12 flex sm:order-none sm:col-span-6 lg:col-span-4 lg:justify-end">
            <motion.div
              onMouseMove={onTilt}
              onMouseLeave={resetTilt}
              style={isDesktop ? { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 } : undefined}
              className="relative w-full lg:max-w-[19rem] xl:max-w-[21rem]"
              data-cursor="Hello"
            >
              {/* ambient glow behind the card */}
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: start ? 1 : 0 }}
                transition={{ duration: 2, ease: EASE, delay: 1 }}
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(51,85,255,0.20),rgba(139,92,246,0.10)_60%,transparent)] blur-2xl"
              />
              {/* offset outline echoing the frame */}
              <motion.div
                aria-hidden
                initial={{ opacity: 0, scale: 0.94 }}
                animate={start ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
                className="absolute -inset-1.5 rounded-[2.1rem] border border-ink/10 bg-surface/40 lg:-inset-3 lg:rounded-[2.6rem]"
              />
              <div className="group relative h-[calc(100svh-22.5rem)] max-h-[30rem] min-h-[15rem] overflow-hidden rounded-[1.75rem] border sm:aspect-[4/5] sm:h-auto sm:max-h-none sm:min-h-0 border-ink/10 bg-ink shadow-[0_1px_0_rgba(255,255,255,0.6),0_40px_80px_-35px_rgba(20,24,60,0.55),0_12px_30px_-18px_rgba(20,24,60,0.35)] lg:rounded-[2rem]">
                <motion.div
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: start ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
                  transition={{ duration: 1.6, ease: EASE, delay: 0.45 }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src="/Img1.jpg"
                    alt="Muhammad Talha — AI Engineer and Software Engineer"
                    fetchpriority="high"
                    style={{ scale: imgScale }}
                    className={`h-full w-full object-cover object-[50%_22%] sm:object-[50%_18%] grayscale transition-[filter] duration-[1.6s] ease-expo group-hover:grayscale-0 ${warm ? "sm:[@media(hover:none)]:grayscale-0" : ""}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent sm:from-black/75 sm:via-black/0" />
                  <motion.div
                    aria-hidden
                    style={{ background: glare }}
                    className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100"
                  />
                </motion.div>
                {/* inner hairline highlight */}
                <div aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-inset ring-white/10" />
                {/* one-off light sweep after the reveal */}
                <motion.div
                  aria-hidden
                  initial={{ x: "-130%" }}
                  animate={start ? { x: "130%" } : { x: "-130%" }}
                  transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 2 }}
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.16)_50%,transparent_65%)]"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 1, ease: EASE, delay: 1.4 }}
                  className="absolute inset-x-0 bottom-0 z-20 hidden items-end justify-between gap-2 p-4 lg:flex"
                >
                  <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7f97ff]" />
                    AI Engineer
                  </span>
                  <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
                    Open to work
                  </span>
                </motion.div>
                {/* Mobile: intro sits on the portrait */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 1.3 }}
                  className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between p-4 sm:hidden"
                >
                  <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7f97ff]" />
                    AI Engineer
                  </span>
                  <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">Web &amp; Mobile</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Phone: intro below the name */}
          <motion.p variants={fade} custom={1} className="order-3 col-span-12 -mt-2 text-[15px] leading-snug text-muted sm:hidden">
            I build intelligent software and ship it through modern <span className="text-serif-hl text-[1.1em] text-ink">web &amp; app</span> development.
          </motion.p>

          {/* Tablet: intro + actions beside the portrait, aligned to its top and bottom */}
          <motion.div variants={fade} custom={0} className="hidden flex-col justify-between self-stretch py-1 sm:col-span-6 sm:flex lg:hidden">
            <div>
              <p className="label">
                AI Engineer <span className="text-ink">+ Software Engineer</span>
              </p>
              <p className="mt-5 text-[clamp(1.3rem,3.1vw,1.7rem)] leading-snug tracking-tight text-ink">
                I build intelligent software and ship it through modern <span className="text-serif-hl">web &amp; app</span> development.
              </p>
              <p className="mt-4 hidden text-[15px] leading-relaxed text-muted md:block">
                Machine learning, LLMs, RAG and computer vision, shipped through FastAPI backends and React interfaces.
              </p>
            </div>
            <div>
              <p className="label mb-4">
                Based in Pakistan&nbsp;·&nbsp;<span className="text-ink"><LocalTime /></span>
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <a href="/Muhammad_Talha_Resume.pdf" download="Muhammad_Talha_Resume.pdf" className="roll-group btn-primary group w-full !px-4">
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100" />
                  <span className="relative">Resume</span>
                  <Download size={16} className="relative" />
                </a>
                <a href="#contact" className="roll-group btn-ghost group w-full bg-surface/60 !px-4 backdrop-blur">
                  <span className="relative whitespace-nowrap">Get in touch</span>
                  <ArrowUpRight size={16} className="relative" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom row */}
        <motion.div style={isDesktop ? { opacity: fadeOut } : undefined} className="mt-5 grid gap-9 border-t border-line pt-5 sm:mt-10 sm:grid-cols-2 sm:items-end sm:gap-x-10 sm:pt-7 lg:mt-12 lg:items-stretch lg:grid-cols-12 lg:gap-6">
          <motion.div variants={fade} custom={1} className="sm:hidden lg:order-2 lg:col-span-5 lg:block">
            <p className="hidden max-w-md text-base leading-relaxed text-muted lg:block">
              AI Engineer building production-ready machine learning: deep learning, NLP & LLMs, RAG chatbots, computer vision and agentic AI,
              shipped through FastAPI backends and React interfaces.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 lg:mt-7 lg:flex lg:flex-wrap lg:items-center">
              <Magnetic strength={0.2} className="block lg:inline-block">
                <a href="/Muhammad_Talha_Resume.pdf" download="Muhammad_Talha_Resume.pdf" className="roll-group btn-primary group w-full !px-4 sm:!px-6 lg:w-auto">
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100" />
                  <span className="relative"><span className="sm:hidden">Resume</span><span className="hidden sm:inline"><RollText>Download resume</RollText></span></span>
                  <Download size={16} className="relative" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2} className="block lg:inline-block">
                <a href="#contact" className="roll-group btn-ghost group w-full bg-surface/60 !px-4 backdrop-blur sm:!px-6 lg:w-auto">
                  <span className="relative"><RollText>Get in touch</RollText></span>
                  <ArrowUpRight size={16} className="relative transition-transform duration-700 ease-expo group-hover:rotate-45" />
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.div variants={fade} custom={0} className="lg:order-1 lg:col-span-4">
            <p className="label mb-3">Currently building</p>
            <div className="relative h-8 overflow-hidden text-xl font-medium tracking-tight text-ink lg:text-2xl">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={roleIndex}
                  initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute left-0 top-0 flex items-center gap-2.5 whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <dl className="mt-7 grid grid-cols-3 border-t border-line sm:max-w-md lg:max-w-sm">
              {STATS.map((st) => (
                <div key={st.label} className="border-r border-line pr-3 pt-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="text-2xl font-medium leading-none tracking-tight text-ink lg:text-[1.7rem]">
                    {start ? <Counter to={st.value} suffix={st.suffix} decimals={st.decimals ?? 0} duration={2.4} /> : "0"}
                  </dd>
                  <p className="label mt-2 whitespace-nowrap !text-[10px]">{st.label}</p>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div variants={fade} custom={2} className="order-3 flex items-end justify-between gap-8 sm:justify-end lg:col-span-3">
            <ul className="flex gap-5 sm:flex-col sm:items-end sm:gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="roll-group group flex items-center gap-1.5 text-sm text-muted transition-colors duration-500 hover:text-ink">
                    <RollText>{s.label}</RollText>
                    <ArrowUpRight size={13} className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="hidden lg:block">
              <ScrollBadge />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
