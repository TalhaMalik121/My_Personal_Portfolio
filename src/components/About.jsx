import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import ClipReveal from "./ui/ClipReveal";
import { reveal } from "../lib/utils";

function Portrait() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref}>
      <ClipReveal as="figure" duration={1.6} data-cursor="Talha" className="group relative aspect-[5/4] overflow-hidden rounded-2xl bg-surface md:aspect-[4/5]">
        <div className="absolute inset-0 animate-kenburns [animation-delay:-6s]">
        <motion.img
          src="/Img4-1400.jpg"
          alt="Portrait of Muhammad Talha, AI Engineer and Software Engineer"
          loading="lazy"
          style={{ y, scale: 1.18 }}
          className="absolute inset-0 h-full w-full object-cover object-[50%_12%] md:object-[50%_25%]"
        />
        </div>
        {/* light shade only behind the caption */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <span className="label !text-white">Muhammad Talha</span>
          <span className="label !text-white/70">CS Undergraduate</span>
        </figcaption>
      </ClipReveal>
    </div>
  );
}

const stats = [
  { label: "Years of experience", value: "3+" },
  { label: "Projects built", value: "10+" },
  { label: "Core focus", value: "AI & Web" },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container-x">
        <SectionHeading index="01" label="About" lines={["Engineering precision,", "*designed with intent.*"]} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <Portrait />
            </div>
          </div>

          <motion.div {...reveal} className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <span className="label mb-6 block md:mb-8">(Who I am)</span>
            <p className="text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.035em] text-ink">
              I am an AI Engineer and final-year Computer Science student who takes models from training to production, pairing machine learning with
              the precision of software engineering.
            </p>

            <p className="mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              From training <span className="text-ink">Convolutional Neural Networks</span> for gesture recognition to architecting{" "}
              <span className="text-ink">Real-time Java Socket Systems</span> and building scalable <span className="text-ink">Full-Stack Web Apps</span>, I
              thrive on solving complex problems with clean, efficient code.
            </p>

            <dl className="mt-12 grid grid-cols-3 border-t border-line md:mt-16">
              {stats.map((s, i) => (
                <motion.div key={s.label} {...reveal} transition={{ ...reveal.transition, delay: 0.1 + i * 0.1 }} className="flex flex-col-reverse border-r border-line py-7 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4 md:[&:not(:first-child)]:pl-6">
                  <dt className="label mt-3">{s.label}</dt>
                  <dd className="whitespace-nowrap text-[clamp(1.5rem,3.4vw,3rem)] font-medium leading-none tracking-tightest text-ink">{s.value}</dd>
                </motion.div>
              ))}
            </dl>

            <figure className="mt-12 border-l border-ink/20 pl-6 md:mt-16 md:pl-8">
              <span className="label mb-4 block">(Goal)</span>
              <blockquote className="text-xl font-medium leading-snug tracking-tight text-ink md:text-2xl">
                My goal is simple: to build clear, intelligent, and user-centric digital experiences that make an impact.
              </blockquote>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
