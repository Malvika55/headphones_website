"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

type StorySectionsProps = {
  scrollYProgress: MotionValue<number>;
};

const beats = [
  {
    id: "overview",
    align: "center",
    range: [0, 0.04, 0.14, 0.2],
    eyebrow: "Sony flagship audio",
    title: "Sony WH-1000XM6",
    copy: [
      "Silence, perfected.",
      "Flagship wireless noise cancelling, re-engineered for a world that never stops.",
    ],
  },
  {
    id: "technology",
    align: "left",
    range: [0.16, 0.23, 0.37, 0.44],
    eyebrow: "Engineering reveal",
    title: "Precision-engineered for silence.",
    copy: [
      "Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.",
      "Every component is tuned for balance, power, and comfort, hour after hour.",
    ],
  },
  {
    id: "noise-cancelling",
    align: "right",
    range: [0.39, 0.47, 0.62, 0.69],
    eyebrow: "Adaptive intelligence",
    title: "Adaptive noise cancelling, redefined.",
    copy: [
      "Multi-microphone array listens in every direction.",
      "Real-time noise analysis adjusts to your environment.",
      "Your music stays pure. Planes, trains, and crowds fade away.",
    ],
  },
  {
    id: "sound",
    align: "left",
    range: [0.64, 0.71, 0.83, 0.9],
    eyebrow: "Sound and upscaling",
    title: "Immersive, lifelike sound.",
    copy: [
      "High-performance drivers unlock detail, depth, and texture in every track.",
      "AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.",
    ],
  },
  {
    id: "buy",
    align: "center",
    range: [0.84, 0.91, 1, 1],
    eyebrow: "Reassembled",
    title: "Hear everything. Feel nothing else.",
    copy: [
      "WH-1000XM6. Designed for focus, crafted for comfort.",
      "Engineered for airports, offices, and everything in between.",
    ],
    cta: true,
  },
] as const;

export default function StorySections({ scrollYProgress }: StorySectionsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.58),transparent_28%,transparent_72%,rgba(5,5,5,0.58))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.22),transparent_26%,transparent_70%,rgba(5,5,5,0.42))]" />
      <div className="absolute inset-x-5 top-20 hidden h-px bg-linear-to-r from-transparent via-white/10 to-transparent md:block" />

      {beats.map((beat) => (
        <StoryBeat
          key={beat.id}
          beat={beat}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}

function StoryBeat({
  beat,
  scrollYProgress,
}: {
  beat: (typeof beats)[number];
  scrollYProgress: MotionValue<number>;
}) {
  const range = [...beat.range];
  const opacity = useTransform(scrollYProgress, range, [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, range, [34, 0, 0, -28]);
  const blur = useTransform(scrollYProgress, range, [10, 0, 0, 8]);
  const filter = useTransform(blur, (value) => `blur(${value}px)`);
  const x = useTransform(
    scrollYProgress,
    range,
    beat.align === "left" ? [-34, 0, 0, -18] : beat.align === "right" ? [34, 0, 0, 18] : [0, 0, 0, 0]
  );

  const position =
    beat.align === "left"
      ? "items-start justify-center text-left"
      : beat.align === "right"
        ? "items-end justify-center text-right"
        : "items-center justify-center text-center";

  const width = beat.align === "center" ? "max-w-4xl" : "max-w-xl";

  return (
    <motion.section
      id={beat.id}
      style={{ opacity, x, y, filter }}
      className={`absolute inset-0 flex ${position} px-5 sm:px-8 lg:px-16`}
    >
      <div className={`pointer-events-auto ${width}`}>
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-brand-cyan/78">
          {beat.eyebrow}
        </p>
        <h1 className="text-balance bg-linear-to-b from-white via-white to-[#bceeff] bg-clip-text text-5xl font-semibold tracking-tight text-transparent drop-shadow-[0_0_30px_rgba(0,214,255,0.08)] sm:text-6xl lg:text-8xl">
          {beat.title}
        </h1>
        <div className="mt-6 space-y-3 text-pretty text-base leading-7 text-white/62 sm:text-lg">
          {beat.copy.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {"cta" in beat && beat.cta && (
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#specs"
              className="rounded-full border border-white/12 bg-linear-to-r from-brand-blue to-brand-cyan px-6 py-3 text-sm font-semibold text-white shadow-[0_0_38px_rgba(0,80,255,0.24)] transition-transform duration-300 hover:scale-[1.02]"
            >
              Experience WH-1000XM6
            </a>
            <a
              href="#specs"
              className="text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              See full specs
            </a>
          </div>
        )}
      </div>
    </motion.section>
  );
}
