import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BrainCircuit, Code2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { useIsDesktop } from "../lib/useMediaQuery";

const services = [
  {
    title: "AI Engineering",
    description:
      "Designing, training and shipping intelligent systems — from research-grade models to production-ready AI products.",
    icon: BrainCircuit,
    features: [
      { name: "Machine Learning", details: "Predictive models, data pipelines" },
      { name: "Deep Learning", details: "Neural networks · PyTorch, TensorFlow" },
      { name: "NLP & LLMs", details: "Transformers, BERT fine-tuning, prompting" },
      { name: "Computer Vision", details: "Recognition, detection · OpenCV" },
      { name: "RAG Chatbots", details: "Embeddings, FAISS retrieval, LLMs" },
      { name: "Agentic AI", details: "Tool-using agents that automate work" },
    ],
  },
  {
    title: "Software Engineering",
    description:
      "Building fast, reliable and beautifully crafted software that puts intelligent features in front of real users.",
    icon: Code2,
    features: [
      { name: "Web Development", details: "React, Next.js, Tailwind CSS" },
      { name: "Backend & APIs", details: "FastAPI, Django, Node.js · model serving" },
      { name: "App Development", details: "Mobile & desktop applications" },
      { name: "Databases", details: "MySQL, MongoDB, PostgreSQL" },
    ],
  },
];

function ServiceCard({ service, index, total, progress }) {
  const range = [index / total, 1];
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, range, [1, targetScale]);
  const dim = useTransform(progress, range, [0, (total - 1 - index) * 0.25]);
  const Icon = service.icon;
  const last = index === total - 1;
  const isDesktop = useIsDesktop();

  return (
    <div className="lg:sticky" style={isDesktop ? { top: `calc(6.5rem + ${index * 22}px)` } : undefined}>
      <motion.article
        style={isDesktop ? { scale } : undefined}
        className={`card-premium spotlight relative origin-top overflow-hidden rounded-3xl ${last ? "" : "mb-5 lg:mb-[14vh]"}`}
      >
        {/* top sheen */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(132,154,255,0.08),transparent_70%)]" />
        {/* darken as it gets covered */}
        <motion.div aria-hidden style={isDesktop ? { opacity: dim } : { opacity: 0 }} className="pointer-events-none absolute inset-0 z-20 bg-background" />

        {/* Counter pinned to the card's top-right, aligned with the icon row */}
        <span className="label absolute right-7 top-[2.6rem] z-10 lg:right-12 lg:top-[4.1rem]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <div className="relative grid gap-10 p-7 lg:grid-cols-12 lg:gap-8 lg:p-12">
          <div className="flex flex-col lg:col-span-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15">
              <Icon size={20} strokeWidth={1.5} className="text-ink" />
            </span>
            <h3 className="mt-10 text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1] tracking-tightest text-ink lg:mt-auto lg:pt-20">
              {service.title}
            </h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{service.description}</p>
          </div>

          <ul className="flex flex-col justify-end lg:col-span-6 lg:col-start-7 lg:pt-14 xl:col-span-5 xl:col-start-8">
            {service.features.map((f, i) => (
              <li key={f.name} className="group flex flex-col gap-1 border-t border-line py-4 last:border-b sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-5">
                <span className="flex shrink-0 items-baseline gap-4">
                  <span className="font-mono text-[11px] text-faint">0{i + 1}</span>
                  <span className="whitespace-nowrap text-lg font-medium tracking-tight text-ink transition-transform duration-700 ease-expo group-hover:translate-x-1.5">
                    {f.name}
                  </span>
                </span>
                <span className="pl-8 text-sm text-muted sm:pl-0 sm:text-right">{f.details}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  );
}

export default function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section id="services" className="theme-dark relative mx-2 scroll-mt-20 overflow-clip rounded-[2rem] bg-background py-16 lg:mx-4 lg:rounded-[3rem] lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(91,124,255,0.16),transparent)] blur-2xl" />
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Services"
          lines={["AI & Software", "*Engineering.*"]}
          aside="Two disciplines, one goal: AI that actually ships. I take ideas from model to product — machine learning, deep learning, computer vision, RAG chatbots and agentic AI, delivered through modern web and app development."
        />

        <div ref={containerRef} className="relative">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} total={services.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
