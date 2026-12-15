import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, X } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ExternalLink from "./ui/ExternalLink";
import { cn, EMAIL, reveal, SOCIALS } from "../lib/utils";

const MIN_MESSAGE = 10;

// Error messages say what went wrong and how to fix it (Nielsen #9)
const schema = z.object({
  name: z.string().trim().min(2, { message: "Please enter your name (at least 2 characters)." }),
  email: z.string().trim().email({ message: "That email doesn't look right. Check for typos, e.g. name@example.com." }),
  message: z.string().trim().min(MIN_MESSAGE, { message: `Please add a little more detail (at least ${MIN_MESSAGE} characters).` }),
});

function Field({ id, label, index, error, hint, textarea, register, ...props }) {
  const Comp = textarea ? "textarea" : "input";
  const helpId = `${id}-help`;
  return (
    <div>
      <div className={cn("relative flex gap-5 border-b pt-8 transition-colors duration-200 focus-within:border-ink", error ? "border-rose-500" : "border-line")}>
        <span aria-hidden className="pt-0.5 font-mono text-[11px] text-faint">
          {index}
        </span>
        <div className="relative flex-1">
          <Comp
            id={id}
            placeholder=" "
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error || hint ? helpId : undefined}
            {...register(id)}
            {...props}
            className={cn("peer w-full bg-transparent pb-4 text-lg text-ink outline-none md:text-xl", textarea && "resize-y")}
          />
          <label
            htmlFor={id}
            className="pointer-events-none absolute left-0 top-0 origin-left text-lg text-muted transition-[transform,color] duration-200 peer-focus:-translate-y-7 peer-focus:scale-[0.7] peer-focus:text-ink peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-[0.7] md:text-xl"
          >
            {label}
          </label>
        </div>
      </div>
      {error ? (
        <p id={helpId} className="mt-2 flex items-start gap-1.5 pl-10 text-sm text-rose-700">
          <AlertCircle size={14} aria-hidden className="mt-0.5 shrink-0" />
          {error.message}
        </p>
      ) : hint ? (
        <p id={helpId} className="mt-2 pl-10 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  };
  return (
    <button type="button" onClick={copy} className="mt-3 inline-flex items-center gap-1.5 py-1 text-sm text-muted transition-colors duration-200 hover:text-ink">
      {copied ? <Check size={14} aria-hidden className="text-emerald-600" /> : <Copy size={14} aria-hidden />}
      <span aria-live="polite">{copied ? "Copied to clipboard" : "Copy email address"}</span>
    </button>
  );
}

export default function Contact() {
  const [toast, setToast] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: "onTouched" });

  const messageLength = (watch("message") || "").trim().length;

  // Success messages clear themselves; errors stay until dismissed
  useEffect(() => {
    if (toast?.type !== "success") return;
    const t = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  const onSubmit = async (data) => {
    setToast(null);
    try {
      const resp = await fetch("https://formspree.io/f/mrblnyew", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (resp.ok) {
        setToast({ type: "success", msg: "Message sent. Thanks! I'll get back to you within a day." });
        reset();
      } else {
        setToast({ type: "error", msg: `Your message couldn't be sent. Your text is still here, so please try again, or email me at ${EMAIL}.` });
      }
    } catch {
      setToast({ type: "error", msg: `No connection. Check your internet and try again; your text has been kept.` });
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Contact"
          lines={["Let's build", "*something remarkable.*"]}
          aside="Have a project in mind or just want to say hi? I'd love to hear from you."
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <motion.div {...reveal} className="lg:col-span-5">
            <div className="sm:grid sm:grid-cols-2 sm:gap-8 lg:block">
              <div>
                <span className="label">(Email)</span>
                <a
                  href={SOCIALS.email}
                  className="group mt-4 flex items-center gap-3 text-[clamp(1.25rem,2.4vw,2rem)] font-medium tracking-tight text-ink"
                >
                  <span className="truncate underline decoration-ink/20 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-ink">{EMAIL}</span>
                  <ArrowUpRight size={22} aria-hidden className="shrink-0" />
                </a>
                <CopyEmail />
              </div>

              <div className="mt-12 sm:mt-0 lg:mt-12">
                <span className="label">(WhatsApp)</span>
                <ExternalLink
                  href="https://wa.me/923197895802"
                  className="group mt-4 flex items-center gap-3 text-[clamp(1.25rem,2.4vw,2rem)] font-medium tracking-tight text-ink"
                >
                  <span className="underline decoration-ink/20 underline-offset-[6px] transition-colors duration-200 group-hover:decoration-ink">+92 319 789 5802</span>
                  <ArrowUpRight size={22} aria-hidden className="shrink-0" />
                </ExternalLink>
              </div>
            </div>

            <div className="mt-12 border-t border-line pt-8">
              <p className="flex items-start gap-2.5 text-ink">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                Open to internships, freelance work &amp; collaborations.
              </p>
              <p className="mt-2 text-sm text-muted">I usually reply within a day.</p>
            </div>
          </motion.div>

          <motion.form {...reveal} onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby="form-note" className="lg:col-span-6 lg:col-start-7">
            <p id="form-note" className="text-sm text-muted">
              All fields are required.
            </p>
            <div className="space-y-6">
              <Field id="name" index="01" label="What's your name?" error={errors.name} register={register} autoComplete="name" />
              <Field id="email" index="02" label="Your email address" type="email" error={errors.email} register={register} autoComplete="email" inputMode="email" />
              <Field
                id="message"
                index="03"
                label="Tell me about your project"
                textarea
                rows={4}
                error={errors.message}
                hint={messageLength < MIN_MESSAGE ? `At least ${MIN_MESSAGE} characters (${messageLength} so far).` : `${messageLength} characters.`}
                register={register}
              />
            </div>

            <div className="mt-12 flex items-center justify-between gap-6">
              <p className="hidden max-w-[16rem] text-xs leading-relaxed text-muted sm:block">Your message goes straight to my inbox. No spam, ever.</p>
              <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn-primary w-full !px-8 !py-4 disabled:cursor-wait disabled:opacity-70 sm:w-auto">
                {isSubmitting ? (
                  <>
                    <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-background/30 border-t-background" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message <ArrowUpRight size={16} aria-hidden />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>

      {/* Screen-reader announcement of the result */}
      <p aria-live="polite" className="sr-only">
        {toast?.msg}
      </p>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 left-4 right-4 z-[80] flex items-start gap-3 rounded-2xl border border-line bg-surface/95 py-3.5 pl-5 pr-3 text-sm text-ink shadow-2xl backdrop-blur-xl md:bottom-8 md:left-auto md:right-8 md:max-w-md"
          >
            {toast.type === "success" ? (
              <CheckCircle2 size={18} aria-hidden className="mt-0.5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle size={18} aria-hidden className="mt-0.5 shrink-0 text-rose-600" />
            )}
            <p className="flex-1">{toast.msg}</p>
            <button onClick={() => setToast(null)} aria-label="Dismiss message" className="-my-1 rounded-full p-1.5 text-muted transition-colors duration-200 hover:bg-ink/5 hover:text-ink">
              <X size={16} aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
