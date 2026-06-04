"use client";

import { motion } from "framer-motion";

const specifications = [
  ["Product Type", "Wireless Over-Ear Headphones"],
  ["Driver Size", "40mm Dynamic Drivers"],
  ["Frequency Response", "20Hz - 20kHz"],
  ["Bluetooth Version", "5.3"],
  ["Wireless Range", "Up to 10 meters"],
  ["Battery Capacity", "800mAh"],
  ["Playback Time", "Up to 40 Hours"],
  ["Playback Time (ANC On)", "Up to 30 Hours"],
  ["Charging Port", "USB Type-C"],
  ["Fast Charging", "Yes"],
  ["Charging Time", "Approximately 2 Hours"],
  ["Noise Cancellation", "Active Noise Cancellation (ANC)"],
  ["Transparency Mode", "Supported"],
  ["Microphone", "AI Noise Reduction Microphone"],
  ["Voice Assistant", "Supported"],
  ["Multi-Device Pairing", "Supported"],
  ["Weight", "250g"],
  ["Compatibility", "Android, iOS, Windows, macOS"],
];

const features = [
  "Active Noise Cancellation",
  "Transparency Mode",
  "Bluetooth 5.3",
  "40-Hour Battery Life",
  "Fast Charging",
  "USB-C Charging",
  "AI Call Noise Reduction",
  "Multi-Device Connectivity",
  "Voice Assistant Support",
  "Touch Controls",
  "Premium Audio Drivers",
  "Low Latency Gaming Mode",
];

const benefits = [
  "Immersive Studio-Quality Sound",
  "Long Battery Life for Travel",
  "Crystal Clear Voice Calls",
  "Comfortable All-Day Wear",
  "Seamless Multi-Device Connectivity",
  "Premium Build Quality",
];

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductSpecifications() {
  return (
    <motion.section
      aria-labelledby="technical-specifications-heading"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      variants={fadeIn}
      className="relative z-10 overflow-hidden border-t border-white/8 bg-brand-primary px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,80,255,0.16),transparent_34%),radial-gradient(circle_at_88%_35%,rgba(0,214,255,0.08),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-cyan/75">
            Product transparency
          </p>
          <h2
            id="technical-specifications-heading"
            className="mt-5 text-4xl font-semibold tracking-tight text-white/92 sm:text-5xl lg:text-6xl"
          >
            Technical Specifications & Features
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/58 sm:text-lg">
            A complete at-a-glance view of the core hardware, connectivity,
            power, comfort, and intelligent listening features.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-white/5 shadow-[0_28px_90px_rgba(0,0,0,0.36)]"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Technical specifications for Sony WH-1000XM6 headphones.
              </caption>
              <thead>
                <tr className="border-b border-white/10 bg-white/8">
                  <th
                    scope="col"
                    className="w-[38%] px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/72 sm:px-7"
                  >
                    Specification Category
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/72 sm:px-7"
                  >
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {specifications.map(([category, details]) => (
                  <tr
                    key={category}
                    tabIndex={0}
                    className="group border-b border-white/6 odd:bg-[#070708] even:bg-[#0b0b0d] transition-colors duration-200 last:border-b-0 hover:bg-[rgba(0,80,255,0.16)] focus-visible:bg-[rgba(0,80,255,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-cyan/70"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-medium text-white/84 transition-colors group-hover:text-white sm:px-7"
                    >
                      {category}
                    </th>
                    <td className="px-5 py-4 text-sm leading-6 text-white/58 transition-colors group-hover:text-white/78 sm:px-7">
                      {details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h3 className="text-2xl font-semibold tracking-tight text-white/90 sm:text-3xl">
              Key Features
            </h3>
            <div
              className="mt-6 flex flex-wrap gap-3"
              aria-label="Key headphone features"
            >
              {features.map((feature) => (
                <span
                  key={feature}
                  tabIndex={0}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/68 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-cyan/45 hover:bg-brand-cyan/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/70"
                >
                  {feature}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          >
            <h3 className="text-2xl font-semibold tracking-tight text-white/90 sm:text-3xl">
              Why Choose These Headphones?
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <article
                  key={benefit}
                  tabIndex={0}
                  className="rounded-lg border border-white/10 bg-[#080809] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/45 hover:bg-[rgba(0,80,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/70"
                >
                  <h4 className="text-base font-semibold text-white/88">
                    {benefit}
                  </h4>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
