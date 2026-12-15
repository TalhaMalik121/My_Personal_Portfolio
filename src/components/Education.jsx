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
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c89b52]/40 to-transparent" />

      <motion.div {...reveal} className="container-x relative">
        <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#8a6224]">
          <img src="/logo.svg" alt="" className="h-5 w-5" />
          <span>(02)</span>
          <span aria-hidden className="h-px w-14 bg-[#a87b2e]/60" />
          <span>Education</span>
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="text-[clamp(2.75rem,6.2vw,6rem)] font-semibold leading-[0.95] tracking-tightest text-ink lg:col-span-7">
            <span className="block pb-[0.04em]">Bachelor of</span>
            <span className="block pb-[0.04em]">Science in</span>
            <span className="block bg-gradient-to-r from-[#c4933f] via-[#a87b2e] to-[#7a5418] bg-clip-text pb-[0.12em] pr-[0.1em] font-serif font-normal italic tracking-[-0.02em] text-transparent">
              Computer Science
            </span>
          </h2>

          <div className="lg:col-span-5 lg:pb-3">
            <div className="flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-1.5 shadow-[0_15px_40px_-15px_rgba(168,123,46,0.45)]">
                <img src="/education/comsats-logo.png" alt="COMSATS University Islamabad logo" className="h-full w-full object-contain" />
              </span>
              <div>
                <h3 className="text-lg font-normal tracking-tight text-ink md:text-xl">COMSATS University Islamabad, Wah Campus</h3>
                <p className="mt-1.5 whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-muted sm:text-[11px] md:text-xs md:tracking-[0.12em]">
                  Feb 2023 – Jan 2027&nbsp;&nbsp;/&nbsp;&nbsp;8th Semester
                </p>
              </div>
            </div>

            <div className="mt-8 h-px bg-line" />

            <ul className="mt-8 space-y-6">
              {HIGHLIGHTS.map((h, i) => (
                <motion.li key={i} {...reveal} transition={{ ...reveal.transition, delay: 0.15 + i * 0.1 }} className="flex gap-4">
                  <Award size={18} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-[#a87b2e]" />
                  <p className="text-base leading-relaxed text-muted md:text-[17px]">{h}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
