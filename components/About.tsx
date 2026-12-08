"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Braces, Code2, Cpu, Database, Globe2, Languages, MapPin, Palette, Sparkles } from "lucide-react";
import { Container } from "@/components/UI";
import { AmbientBlob, Reveal } from "@/components/Animations";
import { SectionHeading } from "@/components/Canvas";
import { languages, personal } from "@/lib/data";
import { easeOutExpo, fadeUp } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

const CURRENTLY = [
  { label: "studying", value: `Computer Engineering, ${personal.university}` },
  { label: "building", value: "web apps, end to end" },
  { label: "open to", value: "new opportunities" },
];

const FACTS = [
  { icon: MapPin, text: personal.location },
  { icon: Languages, text: languages.join(" · ") },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <AmbientBlob
        color="var(--color-pop-lime)"
        className="right-[-8%] top-16 h-80 w-80 sm:h-[26rem] sm:w-[26rem]"
        opacity={0.25}
        drift="b"
        duration={26}
      />

      <Container>
        <Reveal className="flex flex-col gap-12">
          <SectionHeading index="01" frame="about" title="About" highlight="me" />

          <motion.div
            variants={fadeUp}
            className="canvas-card grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-[1.25fr_0.75fr]"
          >
            <div className="order-2 flex flex-col gap-6 lg:order-1">
              <div className="flex flex-col gap-4">
                {personal.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-body-lg leading-relaxed text-text-primary">
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="grid gap-2 rounded-xl border-2 border-dashed border-[#16153a]/20 bg-[var(--color-bg)] p-4 font-mono text-[13px]">
                {CURRENTLY.map(({ label, value }) => (
                  <div key={label} className="flex flex-wrap gap-x-3">
                    <dt className="w-24 shrink-0 text-[var(--color-pop-blue)]">{label}</dt>
                    <dd className="text-text-primary">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="flex flex-wrap gap-2">
                {FACTS.map(({ icon: Icon, text }, i) => (
                  <motion.li
                    key={text}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: easeOutExpo }}
                    className="flex items-center gap-2 rounded-md border-2 border-[#16153a] bg-white px-3 py-1.5 font-mono text-xs font-medium text-text-primary"
                  >
                    <Icon size={14} strokeWidth={2.2} className="text-[var(--color-pop-blue)]" aria-hidden="true" />
                    {text}
                  </motion.li>
                ))}
              </ul>

              <p className="font-mono text-sm text-text-secondary">
                <span className="text-[var(--color-pop-blue)]">{"// "}</span>
                <TypewriterText text="always learning, always building" />
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <AvatarShowcase />
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}

const ORBIT_ICONS = [
  { Icon: Code2, className: "left-2 top-12 rotate-[-10deg]", delay: 0 },
  { Icon: Braces, className: "right-2 top-20 rotate-[8deg]", delay: 0.6 },
  { Icon: Database, className: "left-0 top-[45%] rotate-[7deg]", delay: 1.2 },
  { Icon: Globe2, className: "right-0 top-[43%] rotate-[-8deg]", delay: 1.8 },
  { Icon: Cpu, className: "bottom-12 left-8 rotate-[-8deg]", delay: 2.2 },
  { Icon: Palette, className: "bottom-14 right-8 rotate-[9deg]", delay: 2.8 },
];

/** Illustrated avatar in a soft oval, with tool icons bobbing around it. */
function AvatarShowcase() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, x: 25, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className="relative mx-auto h-[380px] w-full max-w-[390px] sm:h-[420px]"
    >
      {/* soft glow behind the oval */}
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-pop-lime)]/25 blur-3xl"
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* back paper oval, slightly rotated */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[290px] w-[275px] -translate-x-1/2 -translate-y-1/2 rotate-[-3deg] rounded-[45%] border-2 border-[#d9cdbd] bg-[#f7efe4]"
      />

      {/* avatar oval */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 h-[340px] w-[270px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[45%] border-2 border-white/70 bg-[#f3e8da] shadow-[0_25px_70px_rgba(22,21,58,0.16)]"
        whileHover={reducedMotion ? undefined : { rotate: 1.5, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/it-girl-avatar.png"
          alt="Illustrated avatar of Sushma"
          className="h-full w-full object-contain object-bottom"
        />
      </motion.div>

      {ORBIT_ICONS.map(({ Icon, className, delay }) => (
        <FloatingIcon key={className} className={className} delay={delay} reducedMotion={reducedMotion}>
          <Icon size={25} strokeWidth={2.2} />
        </FloatingIcon>
      ))}

      <motion.div
        aria-hidden="true"
        className="absolute right-[18%] top-[3%] z-20 text-[var(--color-pop-orange)]"
        animate={reducedMotion ? undefined : { rotate: [0, 12, -8, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={26} />
      </motion.div>

      <span aria-hidden="true" className="absolute left-[17%] top-[25%] z-20 h-3 w-3 rounded-full bg-[#e8b93a] shadow-sm" />
      <span aria-hidden="true" className="absolute bottom-[28%] right-[13%] z-20 h-2.5 w-2.5 rounded-full bg-[var(--color-pop-orange)] shadow-sm" />

      <motion.div
        className="absolute bottom-2 left-1/2 z-30 -translate-x-1/2 rotate-[-3deg] whitespace-nowrap rounded-full border border-[var(--color-pop-orange)]/30 bg-[#fffaf2] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-pop-orange)] shadow-md"
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="mr-1">✦</span>
        design + code
      </motion.div>
    </motion.div>
  );
}

function FloatingIcon({
  children,
  className,
  delay,
  reducedMotion,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute z-30 ${className}`}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.3, ease: easeOutExpo }}
    >
      <motion.div
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-[#fffaf2]/95 text-[#3d3a52] shadow-[0_12px_30px_rgba(22,21,58,0.12)]"
        animate={reducedMotion ? undefined : { y: [0, -7, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(text);
      setDone(true);
      return;
    }

    let i = 0;
    setDisplayed("");
    setDone(false);

    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));

      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [text, reducedMotion]);

  return (
    <span className="inline-flex items-center">
      {displayed}
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[1px] bg-text-secondary"
        animate={done ? { opacity: [1, 0, 1] } : { opacity: 1 }}
        transition={
          done
            ? { duration: 1, repeat: Infinity, ease: "linear" }
            : { duration: 0 }
        }
      />
    </span>
  );
}