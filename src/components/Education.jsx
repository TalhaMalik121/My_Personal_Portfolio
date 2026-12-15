import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { reveal } from "../lib/utils";

const HIGHLIGHTS = [
  <>
    Final Year Project: <span className="text-ink">Educatio AI</span>, an AI-powered smart classroom that transcribes lectures, quizzes students and
    evaluates teaching, supervised by Dr. Jamal Hussain Shah.
  </>,
  <>
    Awarded the <span className="text-ink">Prime Minister Youth Laptop Scheme 2025</span> merit award for achieving 97% academic merit.
  </>,
  <>Specialized coursework in Data Structures, Algorithms, Web Engineering, Database Systems, Computer Networks, and Object-Oriented Programming.</>,
];

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 overflow-hidden py-16 md:py-24 lg:py-32">
      <motion.div {...reveal} className="container-x relative">
        {/* Same header pattern as every other section */}
        <div className="hairline" />
        <div className="mt-4 flex items-center justify-between md:mt-5">
          <span className="label">
            <span className="text-ink">(02)</span>&nbsp;&nbsp;Education
          </span>
          <span className="label hidden sm:inline">Muhammad Talha — Portfolio</span>
        </div>

        <div className="mt-7 grid md:mt-14 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="text-[clamp(2.6rem,6.2vw,6rem)] font-medium leading-[0.95] tracking-tightest text-ink lg:col-span-7">
            <span className="block pb-[0.04em]">Bachelor of</span>
            <span className="block pb-[0.04em]">Science in</span>
            <span className="block pb-[0.12em]">
              <span className="text-serif-hl">Computer Science.</span>
            </span>
          </h2>

          <div className="min-w-0 lg:col-span-5 lg:pb-3">
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="flex h-14 w-14 shrink-0 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-line bg-white p-1.5 shadow-[0_15px_40px_-15px_rgb(var(--accent)/0.45)]">
                <img src="/education/comsats-logo.png" alt="COMSATS University Islamabad logo" className="h-full w-full object-contain" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-normal tracking-tight text-ink md:text-xl">COMSATS University Islamabad, Wah Campus</h3>
                <p className="mt-1.5 font-mono text-[12px] sm:whitespace-nowrap tracking-[0.08em] text-muted md:text-[13px] md:tracking-[0.12em]">
                  <span className="whitespace-nowrap">Feb 2023 – Jan 2027</span>
                  <span aria-hidden className="hidden sm:inline">&nbsp;&nbsp;/&nbsp;&nbsp;</span>
                  <span className="block whitespace-nowrap sm:inline">8th Semester</span>
                </p>
              </div>
            </div>

            <div className="mt-8 h-px bg-line" />

            <ul className="mt-8 space-y-6">
              {HIGHLIGHTS.map((h, i) => (
                <motion.li key={i} {...reveal} transition={{ ...reveal.transition, delay: 0.15 + i * 0.1 }} className="flex gap-3 sm:gap-4">
                  <Award size={16} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-accent sm:h-[18px] sm:w-[18px]" />
                  <p className="min-w-0 hyphens-auto text-justify text-[15px] leading-relaxed text-muted sm:text-base md:text-[17px]">{h}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
