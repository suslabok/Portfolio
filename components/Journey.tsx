"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Container } from "@/components/UI";
import { SectionHeading } from "@/components/Canvas";
import { AmbientBlob, Reveal } from "@/components/Animations";
import { journey } from "@/lib/data";
import type { JourneyEntry } from "@/lib/data";
import { easeOutExpo, fadeUp } from "@/lib/motion";

/** Card colours: the work entry is orange so it stands out from the navy/blue school cards. */
const ACCENTS = {
  work: { accent: "#e54a10" },
  education: [
    { accent: "#1d1b5e" },
    { accent: "#3a3fe0" },
  ],
} as const;

function accentFor(entry: JourneyEntry, index: number) {
  return entry.kind === "work" ? ACCENTS.work : ACCENTS.education[index % 2];
}

/** The text content shared by the desktop timeline card and the mobile card. */
function EntryBody({ entry, accent }: { entry: JourneyEntry; accent: string }) {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {entry.badge}
        </span>
        <span className="font-mono text-xs text-white/75 sm:text-sm">{entry.period}</span>
      </div>

      <h3 className="mb-1 text-xl font-bold leading-snug text-white sm:text-2xl">{entry.title}</h3>
      <p className="text-base font-medium text-white/90">{entry.org}</p>

      {entry.location && (
        <p className="mt-0.5 flex items-center gap-1 text-sm text-white/70">
          <span aria-hidden="true">📍</span>
          {entry.location}
        </p>
      )}
      {entry.detail && <p className="mt-2 text-sm italic text-white/70">{entry.detail}</p>}

      {entry.points && (
        <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-relaxed text-white/85">
          {entry.points.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/70" />
              {point}
            </li>
          ))}
        </ul>
      )}

      {entry.score && (
        <motion.p
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6, ease: easeOutExpo }}
          className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-sm font-bold sm:text-base"
          style={{ color: accent }}
        >
          ⭐ {entry.score}
        </motion.p>
      )}
    </>
  );
}

function NodeIcon({ entry }: { entry: JourneyEntry }) {
  const Icon = entry.kind === "work" ? Briefcase : GraduationCap;
  return <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
}

function TimelineCard({ entry, index }: { entry: JourneyEntry; index: number }) {
  const { accent } = accentFor(entry, index);
  const isLeft = index % 2 === 0;

  return (
    <div className={`relative flex w-full ${isLeft ? "justify-start" : "justify-end"}`}>
      {/* Node on the centre spine */}
      <div className="absolute left-1/2 top-10 z-20 flex -translate-x-1/2 flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
          className="journey-node flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#16153a] bg-white shadow-[3px_3px_0_#16153a]"
          style={{ color: accent }}
        >
          <NodeIcon entry={entry} />
        </motion.div>
      </div>

      {/* Card slides in from its own side of the spine */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 16, rotate: isLeft ? -1.5 : 1.5 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease: easeOutExpo }}
        whileHover={{ x: -2, y: -4, transition: { type: "spring", stiffness: 260, damping: 22 } }}
        className="journey-card group relative w-[calc(50%-3rem)] rounded-[20px] border-2 border-[#16153a] p-6 shadow-[6px_6px_0_#16153a] sm:p-8"
        style={{ background: accent }}
      >
        <EntryBody entry={entry} accent={accent} />
      </motion.div>
    </div>
  );
}

export function Journey() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const lineScale = useSpring(scrollYProgress, { damping: 30, stiffness: 80, mass: 0.6 });
  const lineGlow = useTransform(lineScale, [0, 1], [0.3, 1]);

  return (
    <section id="journey" className="relative overflow-hidden py-20 sm:py-28">
      <AmbientBlob
        color="#1d1b5e"
        className="-right-16 top-24 h-96 w-96"
        opacity={0.12}
        drift="a"
        duration={28}
      />
      <AmbientBlob
        color="#3a3fe0"
        className="-left-[10%] bottom-20 h-80 w-80"
        opacity={0.12}
        drift="b"
        duration={32}
        offset={10}
      />

      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            index="02"
            frame="journey"
            title="Where it"
            highlight="started"
            subtitle="Experience and education, newest first."
          />
        </Reveal>

        {/* Timeline (tablet and up) */}
        <div ref={timelineRef} className="relative hidden sm:block">
          <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 border-l-2 border-dashed border-[#16153a]/20" />
          <motion.div
            style={{
              scaleY: lineScale,
              opacity: lineGlow,
              background: "linear-gradient(180deg, #ff5a1f, #3a3fe0 35%, #1d1b5e)",
            }}
            className="absolute bottom-0 left-1/2 top-0 w-[2px] origin-top -translate-x-1/2"
          />

          <div className="flex flex-col gap-16 pb-8 pt-4">
            {journey.map((entry, index) => (
              <TimelineCard key={`${entry.org}-${entry.title}`} entry={entry} index={index} />
            ))}
          </div>
        </div>

        {/* Stacked cards (phones) */}
        <div className="flex flex-col gap-6 sm:hidden">
          {journey.map((entry, index) => {
            const { accent } = accentFor(entry, index);
            return (
              <motion.div
                key={`${entry.org}-${entry.title}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-30px" }}
                className="relative rounded-2xl border-2 border-[#16153a] p-5 shadow-[5px_5px_0_#16153a]"
                style={{ background: accent }}
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-white" style={{ color: accent }}>
                  <NodeIcon entry={entry} />
                </div>
                <EntryBody entry={entry} accent={accent} />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
