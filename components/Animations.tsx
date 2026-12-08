"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { HTMLMotionProps } from "framer-motion";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { PenTool } from "lucide-react";
import { cursorSpring, easeOutQuart, staggerContainer, viewportOnce } from "@/lib/motion";
import { useReducedMotion, useFinePointer } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export type RevealProps = HTMLMotionProps<"div"> & {
  stagger?: number;
  delayChildren?: number;
};

interface AmbientBlobProps {
  /** Any CSS color, e.g. "var(--color-accent-pink)". */
  color: string;
  /** Position + size utilities, e.g. "-left-20 top-24 h-72 w-72". */
  className?: string;
  opacity?: number;
  /** "glow" is a soft radial light; "organic" is a translucent paper-cutout shape. */
  shape?: "glow" | "organic";
  /** Which drift path to follow, so neighbouring blobs never move in sync. */
  drift?: "a" | "b" | "c";
  /** Seconds per drift loop. */
  duration?: number;
  /** Seconds to offset the loop by, so blobs start mid-motion instead of at rest. */
  offset?: number;
}

/**
 * Decorative background blob. Drifts with a pure CSS transform animation, which the
 * browser runs on the compositor thread, so it stays smooth while React is busy.
 * The glow is a radial gradient rather than a `filter: blur()`, which avoids an
 * expensive full-size blur every frame. Pauses itself while off-screen.
 */
export function AmbientBlob({
  color,
  className,
  opacity = 0.14,
  shape = "glow",
  drift = "a",
  duration = 26,
  offset = 0,
}: AmbientBlobProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px" });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-paused={inView ? undefined : ""}
      className={cn(
        "ambient-blob pointer-events-none absolute",
        shape === "glow" ? "ambient-glow" : "ambient-organic",
        `drift-${drift}`,
        className
      )}
      style={
        {
          "--blob-color": color,
          opacity,
          animationDuration: `${duration}s`,
          animationDelay: `-${offset}s`,
        } as CSSProperties
      }
    />
  );
}

export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="grid-overlay absolute inset-0 opacity-80" />

      <AmbientBlob
        color="var(--color-accent-violet)"
        className="-left-[14%] -top-[20%] h-[760px] w-[760px]"
        opacity={0.07}
        drift="a"
        duration={30}
      />
      <AmbientBlob
        color="var(--color-accent-pink)"
        className="-right-[16%] top-[15%] h-[700px] w-[700px]"
        opacity={0.07}
        drift="b"
        duration={36}
        offset={8}
      />
      <AmbientBlob
        color="var(--color-accent-amber)"
        className="-bottom-[22%] left-[26%] h-[740px] w-[740px]"
        opacity={0.12}
        drift="c"
        duration={33}
        offset={15}
      />
    </div>
  );
}

export function Reveal({ stagger = 0.1, delayChildren = 0, children, ...props }: RevealProps) {
  return (
    <motion.div
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Custom cursor: a mouse-pointer cursor that follows the pointer with a
 * springy trail and tilts slightly based on movement velocity.
 *
 * Mount this once near the root of your app (e.g. in layout.tsx, alongside
 * <AmbientBackground />). It only activates on fine-pointer (mouse/trackpad)
 * devices — touch devices keep their native behaviour.
 *
 * NOTE: you also need to hide the native cursor wherever this is active,
 * e.g. in globals.css:
 *   @media (pointer: fine) {
 *     body { cursor: none; }
 *     a, button, [role="button"] { cursor: none; }
 *   }
 */
export function CustomCursor() {
  const isFinePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const rippleIdRef = useRef(0);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const sx = useSpring(mx, cursorSpring);
  const sy = useSpring(my, cursorSpring);

  const vx = useVelocity(sx);
  const rotate = useTransform(vx, [-800, 800], [-18, 18]);
  const scale = useSpring(isPressed ? 0.85 : 1, { stiffness: 400, damping: 20 });

  useEffect(() => {
    if (!isFinePointer) return;

    function handleMove(e: MouseEvent) {
      mx.set(e.clientX);
      my.set(e.clientY);
      setIsVisible(true); // no-op re-render when already visible
    }
    function handleDown(e: MouseEvent) {
      setIsPressed(true);
      const id = rippleIdRef.current++;
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    }
    function handleUp() {
      setIsPressed(false);
    }
    function handleLeaveWindow() {
      setIsVisible(false);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("mouseleave", handleLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("mouseleave", handleLeaveWindow);
    };
  }, [isFinePointer, mx, my]);

  if (!isFinePointer) return null;

  return (
    <>
      {/* Click ripples — expand outward from the click point and fade out */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            aria-hidden="true"
            initial={{ opacity: 0.45, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOutQuart }}
            className="pointer-events-none fixed left-0 top-0 z-[998] h-16 w-16 rounded-full border-2"
            style={{
              left: ripple.x,
              top: ripple.y,
              translateX: "-50%",
              translateY: "-50%",
              borderColor: "var(--color-pop-blue)",
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--color-pop-blue) 25%, transparent) 0%, transparent 70%)",
            }}
          />
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none fixed left-0 top-0 z-[999]"
            style={{
              x: sx,
              y: sy,
              originX: 0,
              originY: 0,
              rotate: reducedMotion ? 0 : rotate,
              scale,
            }}
          >
            {/* Pen-tool cursor: the nib tip (top-left of the icon) sits exactly on the pointer. */}
            <PenTool
              className="h-6 w-6 -translate-x-[2px] -translate-y-[2px] fill-white text-[var(--color-pop-blue)] drop-shadow-md"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}