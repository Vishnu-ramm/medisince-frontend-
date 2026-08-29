import { motion } from "framer-motion";
import { useRef, type ReactNode, type PointerEvent as RPointerEvent } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 26,
  tilt = false,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  tilt?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      style={tilt ? { transformPerspective: 1200 } : undefined}
      initial={{ opacity: 0, y, rotateX: tilt ? 10 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Word-by-word staggered heading reveal. */
export function RevealWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.055,
              ease: EASE,
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Pointer-tracked 3D tilt with a soft spotlight following the cursor. */
export function TiltCard({
  children,
  className = "",
  max = 7,
  lift = 8,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  lift?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(
      2
    )}deg) rotateY(${(px * max).toFixed(2)}deg) translate3d(0,${-lift}px,0)`;
    el.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      onClick={onClick}
      className={`card-3d relative ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 [background:radial-gradient(340px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_srgb,var(--c-teal)_18%,transparent),transparent_65%)] group-hover:opacity-100"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
