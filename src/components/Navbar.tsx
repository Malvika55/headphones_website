"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import clsx from "clsx";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [active, setActive] = useState<string>("overview");

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHasScrolled(latest > 40);
  });

  useEffect(() => {
    const sections = ["overview", "technology", "noise-cancelling", "specs", "buy"];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id);
            }
          });
        },
        { threshold: 0.45 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ 
        opacity: hasScrolled ? 1 : 0.62,
        y: 0,
        backgroundColor: hasScrolled ? "rgba(5, 5, 5, 0.75)" : "rgba(5, 5, 5, 0)",
        backdropFilter: hasScrolled ? "blur(18px)" : "blur(0px)",
      }}
      transition={{ duration: 0.42, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-50 flex h-12 items-center justify-between border-b border-white/5 px-4 md:px-10 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-8">
        <Link href="/" className="text-sm font-semibold tracking-tight text-white md:text-base">
          WH-1000XM6
        </Link>
        
        <nav className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {[{label: 'Overview', id: 'overview'},{label: 'Technology', id: 'technology'},{label: 'Noise Cancelling', id: 'noise-cancelling'},{label: 'Specs', id: 'specs'},{label: 'Buy', id: 'buy'}].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              role="tab"
              aria-selected={active === item.id}
              onClick={(e) => {
                e.preventDefault();
                setActive(item.id);
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={clsx(
                "relative cursor-pointer text-xs transition-colors duration-200 after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-center after:scale-x-0 after:bg-brand-cyan after:transition-transform",
                active === item.id ? "text-white after:scale-x-100" : "text-white/58 hover:text-white/88"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
        
        <div className="flex justify-end">
          <a
            href="#buy"
            onClick={(e) => {
              e.preventDefault();
              setActive('buy');
              const el = document.getElementById('buy');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group relative overflow-hidden rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-all duration-300"
          >
            <span className="absolute inset-0 rounded-full border border-white/18 bg-brand-primary transition-colors group-hover:border-brand-cyan/50" />
            <span className="absolute inset-0 rounded-full bg-linear-to-r from-brand-blue/25 to-brand-cyan/20 opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative z-10 drop-shadow-md">Experience WH-1000XM6</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
