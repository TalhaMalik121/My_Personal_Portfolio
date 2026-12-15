import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, LayoutGrid, Rows3 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ExternalLink from "./ui/ExternalLink";
import RollText from "./ui/RollText";
import ClipReveal from "./ui/ClipReveal";
import { cn, EASE, reveal } from "../lib/utils";

const categories = ["All", "Web", "AI/ML", "Programming"];

const projects = [
  {
    name: "Fitness RAG Chatbot",
    desc: "RAG chatbot for domain-specific fitness Q&A: document chunking, embeddings, a FAISS vector index and LLM-generated answers.",
    tags: ["RAG", "FAISS", "LLMs", "Streamlit"],
    category: "AI/ML",
    github: "https://github.com/TalhaMalik121/Fitness-RAG-Chatbot.git",
    demo: null,
    image: "/projects/fitnesschatbot.png",
  },
  {
    name: "Mini Cpp Compiler",
    desc: "A lightweight compiler project for a subset of C++ language features.",
    tags: ["C++", "Compiler", "Programming"],
    category: "Programming",
    github: "https://github.com/TalhaMalik121/Mini-Cpp-Compiler.git",
    demo: null,
    image: "/projects/Mini-cppCompiler.png",
  },
  {
    name: "Sign Language Detection Saas App",
    desc: "Real-time A–Z ASL recognition: a TensorFlow/Keras CNN on MediaPipe hand tracking, served by FastAPI with a React/TypeScript frontend.",
    tags: ["TensorFlow", "MediaPipe", "FastAPI", "React"],
    category: "AI/ML",
    github: "https://github.com/TalhaMalik121/Sign-Language-Detector-Web.git",
    demo: null,
    image: "/projects/sign-language.png",
  },
  {
    name: "Campus Issue Tracker Web App",
    desc: "Platform for managing campus facility issues.",
    tags: ["React", "Node.js", "MongoDB"],
    category: "Web",
    github: {
      frontend: "https://github.com/TalhaMalik121/Campus-Issue-Tracker-Frontend/tree/main/campus-issue-tracker",
      backend: "https://github.com/TalhaMalik121/Campus-Issue-Tracker-Backend.git",
    },
    demo: null,
    image: "/projects/issuetracker.png",
  },
  {
    name: "Empathy-AI Chatbot",
    desc: "AI-powered mental health support platform.",
    tags: ["React", "TailwindCSS", "Firebase"],
    category: "AI/ML",
    github: "https://github.com/TalhaMalik121/Empathy-AI.git",
    demo: null,
    image: "/projects/emphaty.png",
  },
  {
    name: "TODO List App",
    desc: "Simple task manager with local storage.",
    tags: ["React", "CSS3", "Local Storage"],
    category: "Web",
    github: "https://github.com/SHAH2004-creator/pythoneeer-TO-DO",
    demo: "https://shah2004-creator.github.io/pythoneeer-TO-DO/",
    image: "/projects/todo.PNG",
  },
  {
    name: "Digit Recognizer",
    desc: "Handwritten digit classification with a convolutional neural network (CNN).",
    tags: ["Python", "TensorFlow", "OpenCV"],
    category: "AI/ML",
    github: "https://github.com/TalhaMalik121/Digit_Recognizer",
    image: "/projects/digitrecognizer.jpg",
  },
  {
    name: "Group Chat Application",
    desc: "Multi-threaded chat server using Java Sockets.",
    tags: ["Java", "Sockets", "Multi-threading"],
    category: "Programming",
    github: "https://github.com/TalhaMalik121/Group-Chat-Application",
    image: "/projects/chatapp.jpg",
  },
  {
    name: "Catering Management System",
    desc: "Desktop application for catering management.",
    tags: ["Java", "Swing", "OOP", "File Handling"],
    category: "Programming",
    github: "https://github.com/TalhaMalik121/Catering-Management-System.git",
    image: "/projects/catering.jpg",
  },
  {
    name: "Pharmacy Management System",
    desc: "Console-based pharmacy inventory system.",
    tags: ["C++", "File Handling"],
    category: "Programming",
    github: "https://github.com/TalhaMalik121/Pharmacy-Management-System",
    image: "/projects/pharmacy.png",
  },
];

const CATEGORY_COLOR = {
  "AI/ML": "#7c3aed",
  Web: "#0284c7",
  Programming: "#d97706",
};

const linksFor = (p) => {
  const out = [];
  if (typeof p.github === "string") out.push({ label: "Code", href: p.github });
  else out.push({ label: "Frontend code", href: p.github.frontend }, { label: "Backend code", href: p.github.backend });
  if (p.demo) out.push({ label: "Live demo", href: p.demo });
  return out;
};
const mainLink = (p) => p.demo || (typeof p.github === "string" ? p.github : p.github.frontend);
/** Says where the main link goes, so a click never surprises (match with the real world). */
const mainLabel = (p) => (p.demo ? "Open live demo" : "View code on GitHub");

function CategoryTag({ category, className = "" }) {
  return (
    <span className={cn("label inline-flex items-center gap-2 !text-ink", className)}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: CATEGORY_COLOR[category] }} />
      {category}
    </span>
  );
}

function LinkPill({ href, label }) {
  return (
    <ExternalLink
      href={href}
      className="roll-group relative z-20 inline-flex items-center gap-1 rounded-full border border-ink/15 px-3.5 py-1.5 text-xs text-ink transition-colors duration-500 ease-expo hover:border-ink hover:bg-ink hover:text-background"
    >
      <RollText>{label}</RollText>
      <ArrowUpRight size={12} aria-hidden />
    </ExternalLink>
  );
}

/* ---------------- List view: index rows ---------------- */
function ProjectIndex({ items }) {
  return (
    <ul className="border-b border-line">
      {items.map((p, i) => (
        <motion.li
          key={p.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE, delay: (i % 4) * 0.05 }}
          className="group/row relative border-t border-line transition-colors duration-500 first:border-t-0 hover:bg-ink/[0.025]"
        >
          <ExternalLink href={mainLink(p)} aria-label={`${p.name}: ${mainLabel(p)}`} data-cursor="View" className="absolute inset-0 z-10 rounded-none" />
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 transition-transform duration-700 ease-expo group-hover/row:scale-y-100"
            style={{ background: CATEGORY_COLOR[p.category] }}
          />
          <div className="relative grid grid-cols-12 items-center gap-6 py-8">
            <span aria-hidden className="label col-span-1 pl-4">{String(i + 1).padStart(2, "0")}</span>
            <div className="col-span-5 transition-transform duration-700 ease-expo group-hover/row:translate-x-3">
              <h3 className="text-[clamp(1.5rem,2.35vw,2.35rem)] font-medium leading-[1.05] tracking-tightest text-ink">{p.name}</h3>
              <p className="mt-2 max-w-lg text-sm text-muted">{p.desc}</p>
            </div>
            <div className="col-span-3">
              <CategoryTag category={p.category} />
              <p className="mt-2 font-mono text-[11px] text-muted">{p.tags.join(" · ")}</p>
            </div>
            <div className="col-span-3 flex flex-wrap justify-end gap-2">
              {linksFor(p).map((l) => (
                <LinkPill key={l.label} {...l} />
              ))}
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

/* ---------------- Grid view: image cards ---------------- */
function ProjectCard({ p, index }) {
  return (
    <motion.article {...reveal} transition={{ ...reveal.transition, delay: (index % 2) * 0.08 }}>
      <ExternalLink
        href={mainLink(p)}
        aria-label={`${p.name}: ${mainLabel(p)}`}
        data-cursor="View"
        className="card-premium group block overflow-hidden rounded-2xl p-2 transition-[border-color,transform] duration-500 ease-expo hover:border-ink/25 active:scale-[0.98]"
      >
        <ClipReveal className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-elevated bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.7),transparent_70%)] p-4">
          <img src={p.image} alt="" loading="lazy" className="max-h-full max-w-full rounded-md object-contain shadow-[0_20px_40px_-15px_rgba(12,12,30,0.3)] transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-background transition-colors duration-500 group-hover:bg-accent">
            {mainLabel(p)} <ArrowUpRight size={12} aria-hidden />
          </span>
          <span aria-hidden className="absolute right-4 top-4 rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[11px] text-ink backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </ClipReveal>
      </ExternalLink>

      <div className="mt-5 flex items-center justify-between gap-4">
        <CategoryTag category={p.category} />
        <p className="truncate font-mono text-[11px] text-muted">{p.tags.join(" · ")}</p>
      </div>
      <h3 className="mt-3 text-2xl font-medium tracking-tight text-ink md:text-[1.75rem]">{p.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {linksFor(p).map((l) => (
          <LinkPill key={l.label} {...l} />
        ))}
      </div>
    </motion.article>
  );
}

function ProjectGrid({ items }) {
  const [showAll, setShowAll] = useState(false);
  const collapsible = items.length > 4;
  return (
    <>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {items.map((p, i) => (
          <div key={p.name} className={cn(!showAll && i >= 4 && "hidden lg:block")}>
            <ProjectCard p={p} index={i} />
          </div>
        ))}
      </div>
      {collapsible && (
        <button
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="btn-ghost mt-14 w-full md:mx-auto md:flex md:w-auto md:!px-10 lg:hidden"
        >
          {showAll ? "Show fewer projects" : `View all ${items.length} projects`}
        </button>
      )}
    </>
  );
}

/* ---------------- Final Year Project: featured above the list ---------------- */
const FYP = {
  name: "Educatio AI",
  desc: "An AI-powered smart classroom. It listens to a live lecture, transcribes it in real time, quizzes students when class ends and gives the teacher an honest evaluation of their teaching, with notes and resources for everyone.",
  tags: ["Live transcription", "LLMs", "Auto quizzes", "Pedagogy scoring", "EdTech"],
  meta: [
    { k: "Role", v: "Final Year Project" },
    { k: "Timeline", v: "Feb 2026 – Present" },
    { k: "Supervisor", v: "Dr. Jamal Hussain Shah", wide: true },
    { k: "University", v: "COMSATS University Islamabad", wide: true },
  ],
};

function FypVisual() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden rounded-2xl bg-[#0f0c1d] p-3 sm:p-8 xl:min-h-[260px] xl:p-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.55),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(91,124,255,0.35),transparent)] blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />

      {/* browser frame */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.15 }}
        style={{ transformPerspective: 1200 }}
        className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#16132a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2">
          <span aria-hidden className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </span>
          <span className="mx-auto max-w-[60%] truncate rounded-full bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white/60">
            educatio-ai · landing
          </span>
          <span className="w-[34px]" />
        </div>
        <img
          src="/projects/educatio-ai.jpg"
          alt="Educatio AI landing page: a live classroom with real-time transcript and a pedagogy score"
          loading="lazy"
          width="1906"
          height="862"
          className="block w-full"
        />
      </motion.div>
    </div>
  );
}

function FeaturedFYP() {
  return (
    <motion.article {...reveal} className="card-premium relative mb-16 overflow-hidden rounded-3xl p-2 md:mb-24">
      <div className="grid gap-2 xl:grid-cols-12">
        <div className="flex flex-col p-5 sm:p-8 xl:col-span-5 xl:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-background">
              <GraduationCap size={12} aria-hidden /> Final Year Project
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              In progress
            </span>
          </div>

          <h3 className="mt-8 text-[clamp(2.5rem,5.5vw,4.75rem)] font-medium leading-[0.95] tracking-tightest text-ink">
            Educatio <span className="text-accent">AI</span>
          </h3>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-[17px]">{FYP.desc}</p>

          <ul className="mb-10 mt-6 flex flex-wrap gap-2">
            {FYP.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                {t}
              </li>
            ))}
          </ul>

          <dl className="mt-auto grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:grid-cols-4 xl:grid-cols-2">
            {FYP.meta.map((m) => (
              <div key={m.k} className={m.wide ? "col-span-2" : undefined}>
                <dt className="label !text-[11px]">{m.k}</dt>
                <dd className="mt-1.5 whitespace-nowrap text-sm text-ink">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-first xl:order-none xl:col-span-7">
          <FypVisual />
        </div>
      </div>
    </motion.article>
  );
}

const VIEWS = [
  { id: "list", label: "List", icon: Rows3 },
  { id: "grid", label: "Grid", icon: LayoutGrid },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("list");
  const filtered = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);

  return (
    <section id="projects" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Projects"
          lines={["Featured", "*projects.*"]}
          aside="A selection of my recent work, ranging from web applications to machine learning models."
        />

        <FeaturedFYP />

        {/* Toolbar */}
        <div className="flex items-end justify-between gap-6 border-b border-line">
          <div role="group" aria-label="Filter projects by category" className="-mb-px flex gap-6 overflow-x-auto md:gap-10">
            {categories.map((cat) => {
              const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  aria-pressed={selected}
                  className={cn(
                    "roll-group relative flex shrink-0 items-center gap-2 pb-4 pt-2 text-sm transition-colors duration-500 md:text-base",
                    selected ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {cat !== "All" && <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: CATEGORY_COLOR[cat] }} />}
                  <RollText>{cat}</RollText>
                  {selected && (
                    <motion.span layoutId="filter-line" aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                  )}
                  <span className="font-mono text-[11px] text-muted">
                    <span className="sr-only">(</span>
                    {String(count).padStart(2, "0")}
                    <span className="sr-only"> projects)</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div role="group" aria-label="Layout" className="mb-3 hidden shrink-0 items-center gap-1 rounded-full border border-line p-1 lg:flex">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                aria-pressed={view === v.id}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs transition-colors duration-500",
                  view === v.id ? "text-background" : "text-muted hover:text-ink"
                )}
              >
                {view === v.id && (
                  <motion.span layoutId="view-pill" aria-hidden className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <v.icon size={14} aria-hidden className="relative" />
                <span className="relative">{v.label}</span>
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="sr-only">
          {`Showing ${filtered.length} ${filter === "All" ? "" : `${filter} `}project${filtered.length === 1 ? "" : "s"}`}
        </p>

        <motion.div
          key={`${view}-${filter}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className={view === "grid" ? "pt-12" : "pt-12 lg:pt-0"}
        >
          {view === "list" ? (
            <>
              <div className="hidden lg:block">
                <ProjectIndex items={filtered} />
              </div>
              <div className="lg:hidden">
                <ProjectGrid items={filtered} />
              </div>
            </>
          ) : (
            <ProjectGrid items={filtered} />
          )}
        </motion.div>
      </div>
    </section>
  );
}
