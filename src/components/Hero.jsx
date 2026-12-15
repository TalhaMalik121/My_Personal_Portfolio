import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import ExternalLink from "./ui/ExternalLink";
import RollText from "./ui/RollText";
import { useIsDesktop } from "../lib/useMediaQuery";
import { EASE, RESUME, SOCIALS } from "../lib/utils";

// Intro choreography: name lines rise from their masks, everything else fades in after
const line = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({ y: "0%", transition: { duration: 1.3, ease: EASE, delay: 0.15 + i * 0.12 } }),
};
const fade = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay: 0.55 + i * 0.1 } }),
};

const FOCUS = ["RAG chatbots", "Agentic AI", "Computer vision", "Deep learning", "Web & mobile apps"];

const SOCIAL_LINKS = [
  { label: "GitHub", href: SOCIALS.github },
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "Email", href: SOCIALS.email },
];

const STATS = [
  { value: "3+", label: "Years coding" },
  { value: "10+", label: "Projects" },
  { value: "4+", label: "AI apps" },
];

const YEAR = new Date().getFullYear();
const PILL = "flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-md";

/** Local time in Pakistan (minutes only, so nothing ticks distractingly). */
function LocalTime() {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);
  return <time className="tabular-nums">{time}</time>;
}

export default function Hero() {
  const ref = useRef(null);
  const isDesktop = useIsDesktop();

  // Gentle scroll parallax (desktop): name drifts up, portrait lags, meta fades
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const nameY = useTransform(p, [0, 1], ["0%", "-22%"]);
  const portraitY = useTransform(p, [0, 1], ["0%", "-10%"]);
  const imgScale = useTransform(p, [0, 1], [1, 1.12]);

  return (
    <section id="home" ref={ref} className="relative flex flex-col overflow-hidden pb-14 pt-[4.75rem] lg:pb-10 lg:pt-28">
      {/* Static backdrop: dot field, soft accent washes and a vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(var(--ink)/0.14)_1px,transparent_1.6px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_30%,transparent_85%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.12),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-2)/0.10),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(var(--bg))_96%)]" />

      <motion.div initial="hidden" animate="visible" className="container-x relative z-10 flex flex-1 flex-col">
        {/* Meta row */}
        <div>
        <motion.div variants={fade} custom={0} className="grid grid-cols-2 items-center gap-4 lg:grid-cols-12 lg:gap-6">
          <span className="label order-2 justify-self-end whitespace-nowrap sm:order-none sm:justify-self-auto lg:col-span-4">
            <span className="sm:hidden">
              PK&nbsp;·&nbsp;
              <span className="text-ink">
                <LocalTime />
              </span>
            </span>
            <span className="hidden sm:inline lg:hidden">Portfolio ©{YEAR}</span>
            <span className="hidden lg:inline">AI Engineer &amp; Software Engineer</span>
          </span>
          <span className="label hidden lg:col-span-5 lg:block">
            Based in Pakistan&nbsp;&nbsp;·&nbsp;&nbsp;
            <span className="text-ink">
              <LocalTime />
            </span>{" "}
            PKT
          </span>
          <span className="order-1 flex items-center gap-2 justify-self-start whitespace-nowrap rounded-full border border-emerald-600/20 bg-emerald-500/10 py-1.5 pl-2.5 pr-3 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-800 sm:order-none sm:justify-self-end lg:col-span-3 lg:text-[11px]">
            <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for work
          </span>
        </motion.div>
        </div>

        {/* Name + portrait */}
        <div className="mt-auto grid grid-cols-12 items-end gap-x-4 gap-y-4 pt-5 sm:gap-x-8 sm:gap-y-8 sm:pt-6 lg:gap-6 lg:pt-10">
          {/* Name column: on desktop the intro + actions sit right under the name */}
          <motion.div
            style={isDesktop ? { y: nameY } : undefined}
            className="order-2 col-span-12 sm:order-none sm:col-span-12 lg:col-span-8 lg:self-center"
          >
          <motion.h1 className="relative z-10 mt-1 flex flex-wrap gap-x-[0.24em] text-[clamp(2.3rem,10.4vw,6rem)] font-medium leading-[0.92] tracking-tightest sm:mt-0 lg:block lg:text-[clamp(3.4rem,8.2vw,8.25rem)]">
            <span className="sr-only">Muhammad Talha, AI Engineer: machine learning, LLMs, RAG and computer vision</span>
            <span aria-hidden className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={line} custom={0} className="text-silver -ml-[0.07em] block">
                Muhammad
              </motion.span>
            </span>
            <span aria-hidden className="flex items-end gap-6 overflow-hidden pb-[0.06em] lg:gap-10">
              <motion.span variants={line} custom={1} className="text-silver -ml-[0.05em] block">
                Talha<span className="text-accent">.</span>
              </motion.span>
              <motion.span variants={fade} custom={1} className="mb-[0.2em] hidden border-l border-line pl-5 font-mono text-[12px] font-medium uppercase leading-relaxed tracking-[0.18em] text-ink/75 lg:block">
                AI Engineering
                <br />
                <span className="text-ink">+ Software Engineering</span>
              </motion.span>
            </span>
          </motion.h1>

            <motion.div variants={fade} custom={2} className="mt-8 hidden max-w-xl lg:block">
              <p className="text-[17px] leading-relaxed text-ink/85">
                AI Engineer building production-ready machine learning: deep learning, NLP &amp; LLMs, RAG chatbots, computer vision and agentic AI,
                shipped through FastAPI backends and React interfaces.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={RESUME} download="Muhammad_Talha_Resume.pdf" className="roll-group btn-primary !px-6">
                  <RollText>Download resume (PDF)</RollText>
                  <Download size={16} aria-hidden />
                </a>
                <a href="#contact" className="roll-group btn-ghost group bg-surface/60 !px-6">
                  <RollText>Get in touch</RollText>
                  <ArrowUpRight size={16} aria-hidden className="transition-transform duration-700 ease-expo group-hover:rotate-45" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div style={isDesktop ? { y: portraitY } : undefined} className="order-1 col-span-12 flex sm:order-none sm:col-span-6 lg:col-span-4 lg:justify-end lg:self-stretch">
            <div className="relative w-full lg:h-full lg:max-w-[20rem] xl:max-w-[23rem]" data-cursor="Hello">
              <motion.div
                aria-hidden
                variants={fade}
                custom={4}
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(var(--accent)/0.22),rgb(var(--accent-2)/0.12)_60%,transparent)] blur-2xl"
              />
              <motion.div variants={fade} custom={3} aria-hidden className="absolute -inset-1.5 rounded-[2.1rem] border border-ink/10 bg-surface/40 lg:-inset-3 lg:rounded-[2.6rem]" />
              <div className="group relative h-[calc(100svh-22.5rem)] max-h-[30rem] min-h-[15rem] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink shadow-[0_1px_0_rgba(255,255,255,0.6),0_40px_80px_-35px_rgba(20,24,60,0.55),0_12px_30px_-18px_rgba(20,24,60,0.35)] sm:aspect-[4/5] sm:h-auto sm:max-h-none sm:min-h-0 lg:aspect-auto lg:h-full lg:rounded-[2rem]">
                <motion.div
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 1.5, ease: EASE, delay: 0.35 }}
                  className="absolute inset-0"
                >
                  <motion.img
                    src="/Img1.jpg"
                    alt="Muhammad Talha — AI Engineer and Software Engineer"
                    fetchpriority="high"
                    style={{ scale: imgScale }}
                    className="h-full w-full object-cover object-[50%_22%] sm:object-[50%_18%]"
                  />
                  {/* light shade only behind the tags at the bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/35 to-transparent" />
                </motion.div>
                <div aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-inset ring-white/10" />
                {/* Desktop tags */}
                <motion.div variants={fade} custom={6} className="absolute inset-x-0 bottom-0 z-20 hidden items-end justify-between gap-2 p-4 lg:flex">
                  <span className={PILL}>
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    AI Engineer
                  </span>
                  <span className={PILL}>
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Open to work
                  </span>
                </motion.div>
                {/* Phone tags */}
                <motion.div variants={fade} custom={6} className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between p-4 sm:hidden">
                  <span className={PILL}>
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    AI Engineer
                  </span>
                  <span className={PILL}>Web &amp; Mobile</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Phone: intro below the name */}
          <motion.p variants={fade} custom={1} className="order-3 col-span-12 -mt-2 text-[15px] leading-snug text-ink/85 sm:hidden">
            I build intelligent software and ship it through modern <span className="text-serif-hl text-[1.1em] text-ink">web &amp; app</span> development.
          </motion.p>

          {/* Tablet: intro + actions beside the portrait */}
          <motion.div variants={fade} custom={0} className="hidden flex-col justify-between self-stretch py-1 sm:col-span-6 sm:flex lg:hidden">
            <div>
              <p className="label">
                AI Engineer <span className="text-ink">+ Software Engineer</span>
              </p>
              <p className="mt-5 text-[clamp(1.3rem,3.1vw,1.7rem)] leading-snug tracking-tight text-ink">
                I build intelligent software and ship it through modern <span className="text-serif-hl">web &amp; app</span> development.
              </p>
              <p className="mt-4 hidden text-[15px] leading-relaxed text-ink/85 md:block">
                Machine learning, LLMs, RAG and computer vision, shipped through FastAPI backends and React interfaces.
              </p>
            </div>
            <div>
              <p className="label mb-4">
                Based in Pakistan&nbsp;·&nbsp;
                <span className="text-ink">
                  <LocalTime />
                </span>
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <a href={RESUME} download="Muhammad_Talha_Resume.pdf" className="btn-primary w-full !px-4">
                  Resume (PDF) <Download size={16} aria-hidden />
                </a>
                <a href="#contact" className="btn-ghost w-full whitespace-nowrap bg-surface/60 !px-4">
                  Get in touch <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom row */}
        <motion.div className="mt-5 grid gap-9 border-t border-line pt-5 sm:mt-10 sm:grid-cols-2 sm:items-end sm:gap-x-10 sm:pt-7 lg:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          <motion.div variants={fade} custom={1} className="sm:hidden">
            <p className="hidden max-w-md text-base leading-relaxed text-ink/85 lg:block">
              AI Engineer building production-ready machine learning: deep learning, NLP & LLMs, RAG chatbots, computer vision and agentic AI, shipped
              through FastAPI backends and React interfaces.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 lg:mt-7 lg:flex lg:flex-wrap lg:items-center">
              <a href={RESUME} download="Muhammad_Talha_Resume.pdf" className="roll-group btn-primary w-full !px-4 sm:!px-6 lg:w-auto">
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">
                  <RollText>Download resume (PDF)</RollText>
                </span>
                <Download size={16} aria-hidden />
              </a>
              <a href="#contact" className="roll-group btn-ghost group w-full bg-surface/60 !px-4 sm:!px-6 lg:w-auto">
                <RollText>Get in touch</RollText>
                <ArrowUpRight size={16} aria-hidden className="transition-transform duration-700 ease-expo group-hover:rotate-45" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={fade} custom={0} className="lg:col-span-7">
            <p className="label mb-3">Currently building</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] font-medium tracking-tight text-ink lg:text-base">
              {FOCUS.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid grid-cols-3 border-t border-line sm:max-w-md">
              {STATS.map((st) => (
                <div key={st.label} className="flex flex-col-reverse border-r border-line pr-3 pt-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <dt className="label mt-2 whitespace-nowrap !text-[11px]">{st.label}</dt>
                  <dd className="text-2xl font-medium leading-none tracking-tight text-ink lg:text-[1.7rem]">{st.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div variants={fade} custom={2} className="order-3 flex items-end justify-between gap-8 sm:justify-end lg:col-span-5">
            <ul className="flex gap-5 sm:flex-col sm:items-end sm:gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <ExternalLink href={s.href} className="roll-group group flex items-center gap-1.5 py-1 text-sm font-medium text-ink/85 transition-colors duration-500 hover:text-ink">
                    <RollText>{s.label}</RollText>
                    <ArrowUpRight size={13} aria-hidden className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </ExternalLink>
                </li>
              ))}
            </ul>
            <a href="#about" className="group hidden items-center gap-3 text-sm font-medium text-ink/85 transition-colors duration-200 hover:text-ink lg:flex">
              <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-ink/15 transition-colors duration-500 group-hover:text-background">
                <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-ink transition-transform duration-500 ease-expo group-hover:scale-y-100" />
                <ArrowDown size={16} aria-hidden className="relative transition-transform duration-500 ease-expo group-hover:translate-y-0.5" />
              </span>
              Scroll to explore
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
