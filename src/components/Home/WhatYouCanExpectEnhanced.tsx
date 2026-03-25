"use client";

import { motion } from "framer-motion";
import InteractiveWaveBackground from "@/components/Background/InteractiveWaveBackground";

const cards = [
  {
    title: "Component-first UI",
    description: "Reusable, testable components with a consistent design system.",
    accent: "#8b5cf6",
  },
  {
    title: "Production-grade DX",
    description:
      "ESLint/Prettier discipline, predictable state, and maintainable architecture.",
    accent: "#22c55e",
  },
  {
    title: "Fast by default",
    description:
      "Code-splitting, memoization, caching strategies, and Lighthouse driven improvements.",
    accent: "#06b6d4",
  },
] as const;

export default function WhatYouCanExpectEnhanced() {
  return (
    <motion.section
      className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-6 sm:p-8 shadow-sm"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle wave background */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <InteractiveWaveBackground
          strokeColor="rgba(34, 197, 94, 0.55)"
          backgroundColor="transparent"
          waveSpeed={0.45}
          waveAmplitude={0.35}
          mouseInfluence={0.3}
          seed={0.6}
          resolution={0.5}
          lineSpacing={0.35}
          className="h-full w-full"
          style={{ mixBlendMode: "multiply" }}
        />
      </div>

      <div className="relative z-10">
        <motion.h2
          className="text-lg font-semibold text-zinc-100"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          What you can expect
        </motion.h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {cards.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.07, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-white/10 bg-zinc-950/60 p-4 transition-colors"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(520px_circle_at_12%_10%, ${c.accent}28, transparent 55%)`,
                }}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-zinc-50">
                    {c.title}
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-1 h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: c.accent }}
                  />
                </div>
                <p className="mt-1 text-sm text-zinc-300">
                  {c.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

