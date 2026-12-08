"use client";

import { useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiSharp,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiApollographql,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiGraphql,
  SiSqlalchemy,
  SiJsonwebtokens,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiPytorch,
  SiSpacy,
  SiGit,
  SiGithub,
  SiDocker,
  SiRender,
  SiUnity,
  SiThreedotjs,
} from "react-icons/si";
import { Code2, Network } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Container } from "@/components/UI";
import { CanvasFrame, SectionHeading } from "@/components/Canvas";
import type { Variants } from "framer-motion";
import { AmbientBlob, Reveal } from "@/components/Animations";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { skills } from "@/lib/data";
import { useReducedMotion, useFinePointer } from "@/lib/hooks";

interface ToolIcon {
  Icon: IconType;
  color: string;
}

/** Keyed by the exact label strings used in `skills` (lib/data.ts). */
const TOOL_ICONS: Record<string, ToolIcon> = {
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Python: { Icon: SiPython, color: "#3776AB" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  "C#": { Icon: SiSharp, color: "#239120" },
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#000000" },
  Vite: { Icon: SiVite, color: "#646CFF" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Apollo Client": { Icon: SiApollographql, color: "#311C87" },
  "Redux Toolkit": { Icon: SiRedux, color: "#764ABC" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#000000" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  GraphQL: { Icon: SiGraphql, color: "#E10098" },
  "RESTful APIs": { Icon: Network, color: "#1d1b5e" },
  SQLAlchemy: { Icon: SiSqlalchemy, color: "#D71F00" },
  JWT: { Icon: SiJsonwebtokens, color: "#000000" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  "NLP / spaCy": { Icon: SiSpacy, color: "#09A3D5" },
  Git: { Icon: SiGit, color: "#F05032" },
  GitHub: { Icon: SiGithub, color: "#181717" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  Render: { Icon: SiRender, color: "#000000" },
  "Unity Engine": { Icon: SiUnity, color: "#000000" },
  "Three.js": { Icon: SiThreedotjs, color: "#000000" },
};

const DEFAULT_TOOL_ICON: ToolIcon = { Icon: Code2, color: "#1d1b5e" };

interface FloatingToolProps {
  label: string;
  index: number;
  /** False while the box is off-screen, so 29 infinite loops don't run unseen. */
  running: boolean;
  containerRef?: React.RefObject<HTMLElement | null>;
  onOpen?: (label: string) => void;
}

function FloatingTool({ label, index, running, containerRef, onOpen }: FloatingToolProps) {
  const [isActive, setIsActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const reducedMotion = useReducedMotion();

  const { Icon, color } = TOOL_ICONS[label] ?? DEFAULT_TOOL_ICON;

  const duration = 3.2 + ((index * 37) % 22) / 10; // ~3.2s – 5.4s
  const driftY = 6 + ((index * 19) % 10); // 6px – 15px vertical
  const driftX = 3 + ((index * 29) % 7); // 3px – 9px horizontal sway
  const tilt = 4 + ((index * 13) % 6); // 4deg – 9deg tilt
  const phaseShift = (index % 4) * 0.25; // offsets the sway so it doesn't mirror the bob
  const floating = running && !isPinned && !reducedMotion;

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.06}
      dragConstraints={containerRef}
      dragTransition={{ bounceStiffness: 400, bounceDamping: 28 }}
      onDragStart={() => setIsActive(true)}
      onDragEnd={() => {
        setIsActive(false);
        setIsPinned(true);
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onOpen?.(label)}
      whileHover={{ scale: 1.12, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      whileDrag={{ scale: 1.18, zIndex: 30 }}
      animate={
        floating
          ? {
              y: [0, -driftY, 0, driftY * 0.4, 0],
              x: [0, driftX, 0, -driftX, 0],
              rotate: [0, tilt, 0, -tilt, 0],
            }
          : isPinned
            ? { rotate: 0 }
            : { y: 0, x: 0, rotate: 0 }
      }
      transition={
        floating
          ? {
              duration,
              delay: phaseShift,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.8, ease: "easeOut" }
      }
      style={{ touchAction: "none" }}
      className="relative flex select-none flex-col items-center gap-2 cursor-pointer active:cursor-grabbing"
    >
      {/* Shared layoutId with ToolSpotlight: this exact square grows into
          the centered card on click, rather than a new element fading in. */}
      <motion.div
        layoutId={`tool-icon-${label}`}
        className="glass-elevated flex h-11 w-11 items-center justify-center rounded-xl transition-shadow duration-200 sm:h-16 sm:w-16 sm:rounded-2xl lg:h-[4.5rem] lg:w-[4.5rem]"
        style={{
          boxShadow: isActive || isHovered ? `0 0 0 2px ${color}55, var(--shadow-elevated-lg)` : undefined,
        }}
      >
        <Icon aria-hidden="true" style={{ color }} className="h-5 w-5 sm:h-8 sm:w-8" />
      </motion.div>

      <AnimatePresence>
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="glass pointer-events-none absolute -bottom-7 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.65rem] font-medium text-text-secondary"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** Each icon pops into place with a soft spring as the box scrolls into view. */
const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.4, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 170, damping: 17 },
  },
};

function getScatterPosition(index: number, total: number) {
  const goldenAngle = 137.50776;
  const angle = index * goldenAngle * (Math.PI / 180);
  const radius = Math.sqrt((index + 0.5) / total);

  const jitterX = (((index * 53) % 11) - 5) * 0.6;
  const jitterY = (((index * 71) % 11) - 5) * 0.6;

  const rx = 44;
  const ry = 34;

  return {
    x: 50 + radius * rx * Math.cos(angle) + jitterX,
    y: 58 + radius * ry * Math.sin(angle) + jitterY,
  };
}

function FloatingTools() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [, setActiveTool] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(boxRef, { margin: "100px" });
  const isFinePointer = useFinePointer();

  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const sx = useSpring(mx, { damping: 24, stiffness: 220 });
  const sy = useSpring(my, { damping: 24, stiffness: 220 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx}px ${sy}px, color-mix(in srgb, var(--color-accent-violet) 22%, transparent) 0%, color-mix(in srgb, var(--color-accent-pink) 12%, transparent) 40%, transparent 70%)`;
  const glare = useMotionTemplate`radial-gradient(280px circle at ${sx}px ${sy}px, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 40%, transparent 70%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!boxRef.current || reducedMotion || !isFinePointer) return;
    const r = boxRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }
  function handleLeave() {
    mx.set(-800);
    my.set(-800);
  }

  return (
    <motion.div
      ref={boxRef}
      variants={staggerContainer(0.035, 0.15)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="skills-box group relative h-[520px] w-full overflow-hidden rounded-[20px] sm:h-[540px] lg:h-[600px]"
      style={{ transformPerspective: 1200 }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80 mix-blend-overlay"
        style={{ backgroundImage: spotlight }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-90 mix-blend-screen"
        style={{ backgroundImage: glare }}
      />

      {skills.map((item, index) => {
        const { x, y } = getScatterPosition(index, skills.length);
        return (
          <div
            key={item}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <motion.div variants={popIn}>
              <FloatingTool
                label={item}
                index={index}
                running={inView}
                containerRef={boxRef}
                onOpen={setActiveTool}
              />
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
      <AmbientBlob
        color="var(--color-accent-cyan)"
        className="-left-20 top-10 h-80 w-80 sm:h-96 sm:w-96"
        opacity={0.18}
        drift="c"
        duration={27}
      />
      <AmbientBlob
        color="var(--color-accent-violet)"
        className="right-[-8%] bottom-20 h-72 w-72 sm:h-96 sm:w-96"
        opacity={0.14}
        drift="a"
        duration={31}
        offset={7}
      />

      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            index="03"
            frame="stack"
            title="Tools I"
            highlight="build with"
            subtitle="Hover to lift, drag to rearrange. Everything here shows up in my projects."
          />
        </Reveal>

        <CanvasFrame label="stack.frame" showSize className="p-2 sm:p-3">
          <FloatingTools />
        </CanvasFrame>

        <Reveal>
          <motion.div
            variants={fadeUp}
            className="marquee-wrapper relative mt-6 overflow-hidden rounded-md border-2 border-[#16153a] bg-[#16153a] py-3 shadow-[4px_4px_0_var(--color-pop-lime)]"
          >
            <div className="marquee-loop whitespace-nowrap text-sm text-white">
              {[...skills, ...skills].map((skill, i) => (
                <span
                  key={`marquee-${i}-${skill}`}
                  className="mr-8 flex items-center gap-2 font-mono tracking-wide"
                >
                  <span className="h-1.5 w-1.5 bg-[var(--color-pop-lime)]" />
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}