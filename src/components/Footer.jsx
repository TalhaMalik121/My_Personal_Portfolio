import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import ExternalLink from "./ui/ExternalLink";
import RollText from "./ui/RollText";
import { EMAIL, reveal, SOCIALS } from "../lib/utils";

const links = [
  { label: "GitHub", href: SOCIALS.github },
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "Email", href: SOCIALS.email },
];

export default function Footer() {
  return (
    <footer className="theme-dark relative z-10 mx-2 mb-2 overflow-hidden rounded-[2rem] bg-background pb-10 pt-20 md:mx-4 md:mb-4 md:rounded-[3rem] md:pb-8 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.20),transparent)] blur-2xl" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-center">
          <motion.h2 {...reveal} className="text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-tightest">
            Have an idea?
            <br />
            <span className="text-serif-hl">Let's talk.</span>
          </motion.h2>

          <a
            href="#contact"
            className="group relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-ink text-background active:scale-95 md:h-44 md:w-44"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100" />
            <span className="relative flex flex-col items-center gap-2 text-sm font-medium">
              <ArrowUpRight size={22} aria-hidden className="transition-transform duration-700 ease-expo group-hover:rotate-45" />
              Get in touch
            </span>
          </a>
        </div>

        {/* Quick facts */}
        <motion.dl {...reveal} className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3 md:mt-24">
          <div>
            <dt className="label">Email</dt>
            <dd className="mt-3 text-lg font-medium tracking-tight text-ink md:text-xl">
              <a href={SOCIALS.email} className="underline decoration-ink/25 underline-offset-[6px] transition-colors duration-500 hover:decoration-accent">
                {EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Based in</dt>
            <dd className="mt-3 text-lg font-medium tracking-tight text-ink md:text-xl">Pakistan · PKT (UTC+5)</dd>
          </div>
          <div>
            <dt className="label">Status</dt>
            <dd className="mt-3 flex items-center gap-2.5 text-lg font-medium tracking-tight text-ink md:text-xl">
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              Available for work
            </dd>
          </div>
        </motion.dl>

        <div className="mt-12 grid gap-6 border-t border-line pt-6 text-xs text-muted md:grid-cols-3 md:items-center">
          <p className="flex items-center gap-3">
            <img src="/logo.svg" alt="" width="24" height="24" className="h-6 w-6 rounded-md ring-1 ring-white/10" />© {new Date().getFullYear()} Muhammad
            Talha. All rights reserved.
          </p>
          <ul className="flex gap-6 md:justify-center">
            {links.map((l) => (
              <li key={l.label}>
                <ExternalLink href={l.href} className="roll-group py-2 transition-colors duration-500 hover:text-ink">
                  <RollText>{l.label}</RollText>
                </ExternalLink>
              </li>
            ))}
          </ul>
          <a href="#home" className="roll-group inline-flex items-center gap-1.5 py-2 transition-colors duration-500 hover:text-ink md:justify-self-end">
            <RollText>Back to top</RollText> <ArrowUp size={13} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
