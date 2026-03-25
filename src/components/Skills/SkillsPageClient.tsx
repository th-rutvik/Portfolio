"use client";

import { motion } from "framer-motion";
import InteractiveWaveBackground from "@/components/Background/InteractiveWaveBackground";
import SkillsGrid from "@/components/Skills/SkillsGrid";

export default function SkillsPageClient() {
  return (
    <div className="relative">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl"
          animate={{ y: [0, 22, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl"
          animate={{ x: [0, -28, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute inset-0 opacity-30">
          <InteractiveWaveBackground
            strokeColor="rgba(165, 180, 252, 0.45)"
            backgroundColor="transparent"
            waveSpeed={0.25}
            waveAmplitude={0.15}
            mouseInfluence={0.15}
            seed={0.72}
            resolution={0.25}
            lineSpacing={0.25}
            className="h-full w-full"
            style={{ mixBlendMode: "screen" }}
          />
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 text-xs font-semibold text-zinc-200 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Skills & Technologies
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Skills & Technologies
          </h1>
          <p className="mt-3 text-zinc-300">
            A focused list of the tools and technologies I use to build
            production-ready web experiences, from UI engineering and state
            management to performance tuning and real-time systems.
          </p>
        </motion.div>

        <SkillsGrid />
      </div>
    </div>
  );
}

