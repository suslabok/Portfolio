"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { easeOutExpo, fadeUp } from "@/lib/motion";

/** Slide-in only (no opacity), so a heading can never get stuck invisible if a reveal doesn't fire. */
const slideIn: Variants = {
  hidden: { y: 18 },
  show: { y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
};
import { cn } from "@/lib/utils";

const CORNERS: CSSProperties[] = [
  { left: 0, top: 0 },
  { left: "100%", top: 0 },
  { left: 0, top: "100%" },
  { left: "100%", top: "100%" },
];

/** Four square resize handles that pop in once the frame scrolls into view. */
function Handles() {
  return (
    <>
      {CORNERS.map((pos, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="selection-handle"
          style={pos}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 400, damping: 22, delay: 0.25 + i * 0.05 }}
        />
      ))}
    </>
  );
}

interface CanvasFrameProps {
  children: ReactNode;
  /** Layer name shown above the frame, e.g. "avatar.png". */
  label?: string;
  /** Show a live "W × H" readout under the frame. */
  showSize?: boolean;
  className?: string;
}

/** A design-tool selection frame: thin blue outline, corner handles, layer label and optional size readout. */
export function CanvasFrame({ children, label, showSize = false, className }: CanvasFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    if (!showSize || !ref.current) return;
    const el = ref.current;
    const observer = new ResizeObserver(() => {
      const rect = el.getBoundingClientRect();
      setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [showSize]);

  return (
    <div ref={ref} className={cn("relative border-[1.5px] border-[var(--color-pop-blue)]", className)}>
      {label && (
        <span className="absolute -top-6 left-0 font-mono text-[11px] font-medium text-[var(--color-pop-blue)]">
          {label}
        </span>
      )}
      <Handles />
      {children}
      {showSize && size && (
        <span className="absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-md bg-[var(--color-pop-blue)] px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-white">
          {size.w} × {size.h}
        </span>
      )}
    </div>
  );
}

interface SectionHeadingProps {
  /** Two-digit section number, e.g. "01". */
  index: string;
  /** Frame name shown in the label, e.g. "about". */
  frame: string;
  title: string;
  /** Word(s) set on the lime block after the title. */
  highlight?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Section heading in the canvas style. Uses `fadeUp` variants, so place it inside a
 * <Reveal> (or any parent that animates "hidden" → "show").
 */
export function SectionHeading({ index, frame, title, highlight, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <motion.span variants={slideIn} className="font-mono text-xs font-medium text-[var(--color-pop-blue)]">
        {index} <span className="text-text-muted">/</span> {frame}
      </motion.span>

      <motion.div variants={slideIn} className="w-fit">
        <CanvasFrame className="px-4 py-3 sm:px-6 sm:py-4">
          <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-5xl md:text-6xl">
            {title}
            {highlight && (
              <>
                {" "}
                <motion.span
                  initial={{ rotate: 0, scale: 0.92 }}
                  whileInView={{ rotate: -2, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.35 }}
                  className="inline-block rounded-md bg-[var(--color-pop-lime)] px-2 text-[#16153a]"
                >
                  {highlight}
                </motion.span>
              </>
            )}
          </h2>
        </CanvasFrame>
      </motion.div>

      {subtitle && (
        <motion.p variants={fadeUp} className="max-w-2xl font-mono text-sm text-text-secondary">
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
