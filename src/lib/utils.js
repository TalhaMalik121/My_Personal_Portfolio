import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Expo-out: fast start, long silky settle. */
export const EASE = [0.19, 1, 0.22, 1];
/** Quart in-out: for curtains / wipes. */
export const EASE_IN_OUT = [0.76, 0, 0.24, 1];

/** Soft fade-up played once as a block scrolls into view. */
export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 1.1, ease: EASE },
};

export const EMAIL = "talhagulsher7782@gmail.com";
export const RESUME = "/Muhammad_Talha_Resume.pdf";

export const SOCIALS = {
  github: "https://github.com/TalhaMalik121",
  linkedin: "https://www.linkedin.com/in/muhammad-talha-3b6a5a286/",
  // Standard mailto: opens the visitor's own mail app (copy-to-clipboard is offered in Contact)
  email: `mailto:${EMAIL}`,
};
