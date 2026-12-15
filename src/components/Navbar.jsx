import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import ExternalLink from "./ui/ExternalLink";
import RollText from "./ui/RollText";
import { useLenis } from "../lib/SmoothScroll";
import { cn, EASE, RESUME, SOCIALS } from "../lib/utils";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: SOCIALS.github },
  { label: "LinkedIn", href: SOCIALS.linkedin },
  { label: "Email", href: SOCIALS.email },
];


function scrollToSection(id, lenis) {
  const el = document.getElementById(id);
  if (!el) return;
  // Slow glide via Lenis; native scroll (honours reduced-motion) as fallback
  if (lenis) lenis.scrollTo(el, { offset: id === "home" ? 0 : -64, duration: 1.8 });
  else el.scrollIntoView();
  history.replaceState(null, "", `#${id}`);
}

/* ---------------- Mobile: top bar + full-screen menu ---------------- */
function MobileNav({ active, scrolled, onDark }) {
  const [open, setOpen] = useState(false);
  const [dock, setDock] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const lenis = useLenis();
  const { scrollY } = useScroll();

  // Floating dock: after the hero, until the contact section comes into view
  useMotionValueEvent(scrollY, "change", (y) => {
    const contact = document.getElementById("contact");
    const contactTop = contact ? contact.getBoundingClientRect().top : Infinity;
    setDock(y > window.innerHeight * 0.85 && contactTop > window.innerHeight * 0.75);
  });

  // While open: lock page scroll, move focus into the menu, close on Escape,
  // and hand focus back to the toggle on close (user control & freedom).
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      root.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open, lenis]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    // wait until scrolling is unlocked before moving
    setTimeout(() => scrollToSection(id, lenis), 30);
  };

  return (
    <div className="lg:hidden">
      {/* Top bar */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] border-b transition-colors duration-200",
          (onDark || open) && "theme-dark",
          scrolled || open ? "border-line bg-background/90 backdrop-blur-xl" : "border-transparent bg-transparent"
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <a href="#home" onClick={(e) => go(e, "home")} className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-ink">
            <img src="/logo.svg" alt="" width="32" height="32" className="h-8 w-8 rounded-[9px] ring-1 ring-ink/10" />
            Muhammad Talha
          </a>
          <button
            ref={toggleRef}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 items-center gap-2.5 rounded-full border border-ink/15 pl-4 pr-3 text-xs font-medium text-ink"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden className="relative block h-3 w-4">
              <span className={cn("absolute left-0 h-px w-4 bg-ink transition-transform duration-200", open ? "top-1/2 rotate-45" : "top-[20%]")} />
              <span className={cn("absolute left-0 h-px w-4 bg-ink transition-transform duration-200", open ? "top-1/2 -rotate-45" : "top-[80%]")} />
            </span>
          </button>
        </div>
      </header>

      {/* Floating dock (phones) */}
      <AnimatePresence>
        {dock && !open && (
          <motion.div
            key="dock"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="theme-dark fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[75] flex items-center justify-between gap-3 rounded-full border border-line bg-background/90 p-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <a href="#home" onClick={(e) => go(e, "home")} className="flex items-center gap-2.5 pl-1" aria-label="Back to top">
              <img src="/logo.svg" alt="" width="36" height="36" className="h-9 w-9 rounded-full ring-1 ring-white/10" />
              <span className="flex flex-col leading-none">
                <span className="text-[13px] font-medium text-ink">Muhammad Talha</span>
                <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </span>
            </a>
            <a
              href="#contact"
              onClick={(e) => go(e, "contact")}
              className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-background"
            >
              Let's talk <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            ref={menuRef}
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="theme-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-background px-5 pb-8 pt-24"
          >
            <nav aria-label="Mobile" className="relative flex-1">
              <ul>
                {navItems.map((item, i) => (
                  <li key={item.id} className="overflow-hidden border-b border-line">
                    <motion.a
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.04 }}
                      href={`#${item.id}`}
                      onClick={(e) => go(e, item.id)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="flex items-center justify-between py-3 active:opacity-60"
                    >
                      <span className="flex items-center gap-3">
                        <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", active === item.id ? "bg-accent" : "bg-transparent")} />
                        <span className={cn("text-[2.15rem] font-medium leading-tight tracking-tightest", active === item.id ? "text-ink" : "text-ink/70")}>
                          {item.label}
                        </span>
                      </span>
                      <span aria-hidden className="font-mono text-[11px] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative mt-8 space-y-6">
              <a href={RESUME} download="Muhammad_Talha_Resume.pdf" className="btn-primary w-full">
                Download resume (PDF) <Download size={16} aria-hidden />
              </a>
              <div className="flex items-center justify-between">
                {SOCIAL_LINKS.map((s) => (
                  <ExternalLink key={s.label} href={s.href} className="flex items-center gap-1 py-2 text-sm text-muted active:text-ink">
                    {s.label} <ArrowUpRight size={13} aria-hidden />
                  </ExternalLink>
                ))}
              </div>
              <p className="label flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Available for work
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 30));

  // Highlight the section currently in view (where am I?)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Flip the bar to the dark palette while a .theme-dark panel sits beneath it
  useEffect(() => {
    const under = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)));
        setOnDark(under.size > 0);
      },
      { rootMargin: "0px 0px -94% 0px" }
    );
    document.querySelectorAll("main .theme-dark, footer.theme-dark").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Reading progress */}
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[90] h-0.5 origin-left bg-accent" style={{ scaleX: progress }} />

      {/* Desktop */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 hidden lg:block"
      >
        <div
          className={cn(
            "border-b transition-colors duration-200",
            onDark && "theme-dark",
            scrolled ? "border-line bg-background/80 backdrop-blur-xl" : "border-transparent bg-transparent"
          )}
        >
          <nav aria-label="Primary" className="container-x flex h-[72px] items-center justify-between">
            <a href="#home" className="roll-group group flex items-center gap-3 text-[15px] font-medium tracking-tight text-ink">
              <img src="/logo.svg" alt="" width="32" height="32" className="h-8 w-8 rounded-[9px] ring-1 ring-ink/10 transition-transform duration-700 ease-expo group-hover:rotate-[-8deg]" />
              <RollText>Muhammad Talha</RollText>
            </a>

            <ul className="flex items-center gap-7">
              {navItems.slice(1).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "roll-group flex items-center gap-2 py-2 text-[13px] transition-colors duration-300",
                      active === item.id ? "font-medium text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <span aria-hidden className="relative flex h-1.5 w-1.5 items-center justify-center">
                      {active === item.id && (
                        <motion.span layoutId="nav-dot" className="absolute h-1.5 w-1.5 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                      )}
                    </span>
                    <RollText>{item.label}</RollText>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a href={RESUME} download="Muhammad_Talha_Resume.pdf" className="roll-group btn-ghost !px-4 !py-2.5 text-[13px]">
                <RollText>Resume</RollText> <Download size={14} aria-hidden />
              </a>
              <a href="#contact" className="roll-group btn-primary group !px-5 !py-2.5 text-[13px]">
                <RollText>Let's talk</RollText>
                <ArrowUpRight size={15} aria-hidden className="transition-transform duration-700 ease-expo group-hover:rotate-45" />
              </a>
            </div>
          </nav>
        </div>
      </motion.header>

      <MobileNav active={active} scrolled={scrolled} onDark={onDark} />
    </>
  );
}
