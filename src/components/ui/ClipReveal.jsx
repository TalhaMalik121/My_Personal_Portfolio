import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE } from "../../lib/utils";

/**
 * Image wipe: the frame opens upward from the bottom once it scrolls into view.
 * We observe an unclipped wrapper, because a fully clipped element never
 * reports as intersecting.
 */
export default function ClipReveal({ as = "div", className, children, duration = 1.4, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const Tag = motion[as];
  return (
    <div ref={ref}>
      <Tag
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: inView ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration, ease: EASE }}
        className={className}
        {...rest}
      >
        {children}
      </Tag>
    </div>
  );
}
