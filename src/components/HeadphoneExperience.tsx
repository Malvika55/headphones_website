"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CanvasSequence from "@/components/CanvasSequence";
import ProductSpecifications from "@/components/ProductSpecifications";
import StorySections from "@/components/StorySections";

const proofPoints = [
  { value: "12", label: "microphones for adaptive isolation" },
  { value: "30h", label: "battery with noise cancelling active" },
  { value: "3min", label: "quick charge for hours of listening" },
  { value: "LDAC", label: "high-resolution wireless audio" },
];

export default function HeadphoneExperience() {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const lowerOpacity = useTransform(scrollYProgress, [0.88, 0.98], [0, 1]);

  return (
    <>
      <section
        ref={stageRef}
        className="relative h-[430vh] overflow-clip bg-brand-primary"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <CanvasSequence scrollYProgress={scrollYProgress} />
          <StorySections scrollYProgress={scrollYProgress} />
        </div>
      </section>

      <motion.section
        id="specs"
        style={{ opacity: lowerOpacity }}
        className="relative z-10 border-t border-white/8 bg-brand-secondary px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-cyan/75">
              Flagship engineering
            </p>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white/92 sm:text-5xl lg:text-6xl">
              Quiet power, measured in the details.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/58 sm:text-lg">
              WH-1000XM6 brings precision noise control, expansive wireless audio,
              and long-wear comfort into a refined form built for movement, work,
              and focused listening.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2">
            {proofPoints.map((item) => (
              <div
                key={item.value}
                className="bg-[#070708] p-6 sm:p-7"
              >
                <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {item.value}
                </div>
                <p className="mt-3 max-w-56 text-sm leading-6 text-white/52">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <ProductSpecifications />
    </>
  );
}
