"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Button, Container } from "@/components/UI";
import { ChiyaCup, DraggableSticker } from "@/components/Stickers";
import { personal } from "@/lib/data";
import { easeOutExpo } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/* ─────────────────────────── Ransom-note name ─────────────────────────── */

interface LetterStyle {
  font: string;
  color: string;
  bg?: string;
  /** Multiplier on the shared --ransom-base font size. */
  scale: number;
  rotate: number;
  pad?: string;
}

const LETTER_STYLES: LetterStyle[] = [
  { font: "font-ransom-round", color: "var(--color-pop-lime)", scale: 1, rotate: -6 },
  { font: "font-ransom-block", color: "#1d1b5e", bg: "var(--color-pop-orange)", scale: 0.78, rotate: -3, pad: "px-[0.14em] py-[0.06em]" },
  { font: "font-ransom-serif", color: "#1d1b5e", scale: 1.22, rotate: 2 },
  { font: "font-ransom-block", color: "var(--color-pop-blue)", scale: 0.56, rotate: 0 },
  { font: "font-ransom-block", color: "var(--color-pop-orange)", scale: 0.6, rotate: 7 },
  { font: "font-ransom-round", color: "var(--color-pop-pink)", scale: 1.1, rotate: 3 },
  { font: "font-ransom-serif italic", color: "#ffffff", bg: "#1d1b5e", scale: 0.82, rotate: -4, pad: "px-[0.16em]" },
  { font: "font-ransom-round", color: "#1d1b5e", bg: "var(--color-pop-lime)", scale: 0.74, rotate: 5, pad: "px-[0.14em] py-[0.04em]" },
];

const NAME = "SUSHMA";
const LETTER_STYLE_ORDER = NAME.split("").map((_, i) => i % LETTER_STYLES.length);

function RansomLetter({ char, styleIndex, order }: { char: string; styleIndex: number; order: number }) {
  const st = LETTER_STYLES[styleIndex];

  return (
    <motion.span
      initial={{ opacity: 0, y: 50, scale: 0.5, rotate: st.rotate * 4 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: st.rotate }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.35 + order * 0.09 }}
      whileHover={{ y: -8, rotate: st.rotate * -0.6 }}
      aria-hidden="true"
      className={cn("inline-block rounded-md leading-[0.85]", st.font, st.pad)}
      style={{
        color: st.color,
        background: st.bg,
        fontSize: `calc(var(--ransom-base) * ${st.scale})`,
      }}
    >
      {char}
    </motion.span>
  );
}

/* ─────────────────────────── Canvas chrome ─────────────────────────── */

const HANDLES: CSSProperties[] = [
  { left: 0, top: 0 },
  { left: "50%", top: 0 },
  { left: "100%", top: 0 },
  { left: 0, top: "50%" },
  { left: "100%", top: "50%" },
  { left: 0, top: "100%" },
  { left: "50%", top: "100%" },
  { left: "100%", top: "100%" },
];

interface RulerMark {
  left: number;
  width: number;
}

function CanvasRuler({ mark }: { mark: RulerMark | null }) {
  return (
    <div aria-hidden="true" className="canvas-ruler absolute inset-x-0 top-0 z-30 h-7 overflow-hidden">
      {Array.from({ length: 26 }, (_, i) => (
        <span
          key={i}
          className="absolute top-1 font-mono text-[9px] text-text-muted"
          style={{ left: i * 100 + 4 }}
        >
          {i * 100}
        </span>
      ))}
      {mark && (
        <motion.span
          className="absolute top-0 h-[3px] bg-[var(--color-pop-blue)]"
          initial={false}
          animate={{ left: mark.left, width: mark.width }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
        />
      )}
    </div>
  );
}

function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const first = window.setTimeout(() => setTime(format()), 0);
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className="font-mono text-xs font-semibold tabular-nums tracking-wider text-text-primary">
      {time ?? " "}
    </span>
  );
}

/** Selection box with handles, a layer label, and a live W × H readout, like a design tool. */
function SelectionBox({
  children,
  canvasRef,
  onMeasure,
}: {
  children: React.ReactNode;
  canvasRef: RefObject<HTMLElement | null>;
  onMeasure: (mark: RulerMark) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(() => {
      const rect = box.getBoundingClientRect();
      setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      const canvasRect = canvasRef.current?.getBoundingClientRect();
      if (canvasRect) onMeasure({ left: rect.left - canvasRect.left, width: rect.width });
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [canvasRef, onMeasure]);

  return (
    <motion.div
      ref={boxRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative border-[1.5px] border-[var(--color-pop-blue)] px-4 py-6 sm:px-10 sm:py-10"
    >
      <span className="absolute -top-6 left-0 font-mono text-[11px] font-medium text-[var(--color-pop-blue)]">
        my name is
      </span>

      {HANDLES.map((pos, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="selection-handle"
          style={pos}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.3 + i * 0.03 }}
        />
      ))}

      {children}

      {size && (
        <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 rounded-md bg-[var(--color-pop-blue)] px-2 py-1 font-mono text-[11px] font-semibold tabular-nums text-white">
          {size.w} × {size.h}
        </span>
      )}
    </motion.div>
  );
}

function SpeechBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay: 1.1 }}
      className="relative origin-bottom-left"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative rounded-2xl border-2 border-[#16153a] bg-white px-4 py-2 shadow-[3px_4px_0_#16153a]"
      >
        <p className="font-hand text-2xl font-bold leading-none text-[#16153a] sm:text-3xl">hello, world!</p>
        <span
          aria-hidden="true"
          className="absolute -bottom-[9px] left-8 h-4 w-4 rotate-45 border-b-2 border-r-2 border-[#16153a] bg-white"
        />
      </motion.div>
    </motion.div>
  );
}

function AvailablePill() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary sm:text-xs">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-pop-green)] opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-pop-green)]" />
      </span>
      Available for
      <span className="border-2 border-[#16153a] bg-[var(--color-pop-lime)] px-2 py-1 text-[#16153a] shadow-[3px_3px_0_#16153a]">
        Jobs
      </span>
    </div>
  );
}

const TAGS = [
  { label: "Full stack", bg: "var(--color-pop-pink)", rotate: -2 },
  { label: "React / Next.js", bg: "#1d1b5e", rotate: 1.5 },
  { label: "FastAPI · Node", bg: "var(--color-pop-blue)", rotate: -1 },
  { label: "AI / ML", bg: "var(--color-pop-green)", rotate: 2 },
];

function SkillTags() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {TAGS.map((tag, i) => (
        <motion.li
          key={tag.label}
          initial={{ opacity: 0, y: 20, rotate: tag.rotate * 4 }}
          animate={{ opacity: 1, y: 0, rotate: tag.rotate }}
          transition={{ type: "spring", stiffness: 200, damping: 16, delay: 1.3 + i * 0.08 }}
          whileHover={{ rotate: 0, y: -4 }}
          className="pop-tag"
          style={{ background: tag.bg }}
        >
          {tag.label}
        </motion.li>
      ))}
    </ul>
  );
}

/* ─────────────────────────── ID card ─────────────────────────── */

const CARD_W = 300;
const CARD_H = 480;
const ANCHOR_X = CARD_W / 2;
const STRAP_LENGTH = 96;

function buildStrapPath(offsetX: number, offsetY: number) {
  const endX = ANCHOR_X + offsetX;
  const endY = STRAP_LENGTH + offsetY;
  const controlX = ANCHOR_X + offsetX * 0.55;
  const controlY = STRAP_LENGTH * 0.5 + offsetY * 0.2;
  return `M ${ANCHOR_X} 0 Q ${controlX} ${controlY} ${endX} ${endY}`;
}

function IdCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const strapRef = useRef<SVGPathElement>(null);

  function syncStrapPath() {
    strapRef.current?.setAttribute("d", buildStrapPath(x.get(), y.get()));
  }
  useMotionValueEvent(x, "change", syncStrapPath);
  useMotionValueEvent(y, "change", syncStrapPath);

  return (
    <motion.div
      initial={{ y: -160, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.5 }}
      className="relative mx-auto h-[384px] w-[240px] sm:h-[432px] sm:w-[270px] lg:h-[480px] lg:w-[300px]"
    >
      <div
        className="absolute left-0 top-0 origin-top-left scale-[0.8] sm:scale-[0.9] lg:scale-100"
        style={{ width: CARD_W, height: CARD_H }}
      >
        <svg
          className="pointer-events-none absolute left-0 top-0"
          width={CARD_W}
          height={CARD_H}
          style={{ overflow: "visible" }}
        >
          <path
            ref={strapRef}
            id="strap-path"
            d={buildStrapPath(0, 0)}
            fill="none"
            stroke="#3a3fe0"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <text fontSize="8" fontWeight="700" letterSpacing="2.5" fill="#d6f01f">
            <textPath href="#strap-path" startOffset="12%">
              SUSHMA · ACHARYA
            </textPath>
          </text>
        </svg>

        <motion.div
          drag
          dragSnapToOrigin
          dragElastic={0.15}
          dragConstraints={{ left: -140, right: 140, top: -30, bottom: 140 }}
          dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
          whileDrag={{ rotate: 4 }}
          style={{ x, y, left: ANCHOR_X, top: STRAP_LENGTH }}
          data-cursor-label="DRAG ME"
          className="absolute w-60 -translate-x-1/2 cursor-grab rounded-[1.6rem] border-[7px] border-[var(--color-pop-lime)] bg-white p-3 shadow-[0_24px_50px_-12px_rgba(22,21,58,0.35)] active:cursor-grabbing"
        >
          <div className="mx-auto mb-2 h-2 w-10 rounded-full bg-neutral-200" />

          <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold text-[#16153a]">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16153a]" />
              SA.portfolio
            </span>
            <span>2026</span>
          </div>

          <div className="relative h-44 w-full overflow-hidden rounded-lg border-2 border-[#16153a] bg-neutral-800">
            <Image
              src="/images/profile.jpg"
              alt={personal.name}
              fill
              priority
              sizes="216px"
              draggable={false}
              className="object-cover"
            />
          </div>

          <p className="font-hand mt-2 text-[1.9rem] font-bold leading-none text-[#16153a]">{personal.name}</p>
          <p className="font-ransom-block mt-1 text-[13px] leading-[1.15] text-[#16153a]">
            Full stack
            <br />
            developer
          </p>
          <p className="mt-1 font-mono text-[9px] text-text-muted">{personal.location}</p>
          <div aria-hidden="true" className="barcode mt-2 h-7 w-full" />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── Bits ─────────────────────────── */

function ScrollIndicator() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-4 w-4 text-text-muted" aria-hidden="true" />
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────── Hero ─────────────────────────── */

export function Hero() {
  const canvasRef = useRef<HTMLElement>(null);
  const [rulerMark, setRulerMark] = useState<RulerMark | null>(null);
  const handleMeasure = useCallback((mark: RulerMark) => setRulerMark(mark), []);

  return (
    <section
      id="home"
      ref={canvasRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-24 pt-7"
    >
      <CanvasRuler mark={rulerMark} />

      <Container className="relative z-10 flex flex-1 items-center !max-w-7xl">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-8">
          <div className="flex flex-col items-center gap-8 pt-10">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <LiveClock />
            </motion.div>

            <div className="relative mt-16" style={{ "--ransom-base": "clamp(2.6rem, 12vw, 8.5rem)" } as CSSProperties}>
              {/* Bubble + chiya cup perch on the top edge of the selection */}
              <div className="absolute -top-[4.6rem] right-0 z-20 sm:right-6">
                <SpeechBubble />
              </div>
              <DraggableSticker bounds={canvasRef} rotate={-10} delay={1} className="-left-6 -top-28 sm:-left-20 sm:-top-24" label="Cup of chiya">
                <ChiyaCup />
              </DraggableSticker>

              <SelectionBox canvasRef={canvasRef} onMeasure={handleMeasure}>
                <h1 className="flex items-end justify-center gap-[0.04em]" aria-label={personal.name}>
                  {NAME.split("").map((char, i) => (
                    <RansomLetter key={i} char={char} order={i} styleIndex={LETTER_STYLE_ORDER[i]} />
                  ))}
                </h1>
              </SelectionBox>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-6 max-w-xl text-balance text-center font-mono text-sm text-text-secondary"
            >
              {personal.role} at {personal.university}, building full-stack web apps and AI-powered tools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 1.25 }}
            >
              <AvailablePill />
            </motion.div>

            <SkillTags />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 1.6 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Button href="#projects" cursorLabel="VIEW">
                See my work
              </Button>
              <Button href="#contact" variant="secondary" cursorLabel="SAY HI">
                Get in touch
              </Button>
            </motion.div>
          </div>

          <div className="lg:self-start">
            <IdCard />
          </div>
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}
