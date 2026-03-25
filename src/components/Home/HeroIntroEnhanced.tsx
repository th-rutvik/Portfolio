"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { links } from "@/lib/siteData";
import InteractiveWaveBackground from "@/components/Background/InteractiveWaveBackground";
import { FaLinkedin } from "react-icons/fa";
import { FiCompass, FiFileText } from "react-icons/fi";

const specialtyCards = [
  {
    title: "Specialty",
    value: "UI Engineering",
    accent: "#8b5cf6",
  },
  {
    title: "Performance",
    value: "Core Web Vitals",
    accent: "#22c55e",
  },
  {
    title: "Experience",
    value: "Real-time Apps",
    accent: "#06b6d4",
  },
] as const;

export default function HeroIntroEnhanced() {
  return (
    <div className="relative">
      {/* Decorative wave background */}
      <div className="pointer-events-none absolute -inset-8 opacity-30">
        <InteractiveWaveBackground
          strokeColor="rgba(139, 92, 246, 0.55)"
          backgroundColor="transparent"
          waveSpeed={0.55}
          waveAmplitude={0.55}
          mouseInfluence={0.45}
          seed={0.25}
          resolution={0.45}
          lineSpacing={0.35}
          className="h-full w-full"
          style={{ filter: "saturate(1.2)" }}
        />
      </div>

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 text-xs text-zinc-100 shadow-sm backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Available for freelance & full-time
        </motion.div>

        <motion.h1
          className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.6 }}
        >
          Web Developer{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            5+ years
          </span>{" "}
          of experience
        </motion.h1>

        <motion.p
          className="mt-4 max-w-xl text-base leading-7 text-zinc-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6 }}
        >
          I build modern, scalable frontend systems with clean component
          architecture, state management, and UI performance in mind. From
          analytics dashboards to real-time experiences, I focus on delivering
          polished, responsive interfaces that feel fast and reliable.
        </motion.p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/skills"
            className="inline-flex items-center justify-center rounded-full"
          >
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950/40 px-5 py-3 text-sm font-medium text-zinc-50 shadow-sm backdrop-blur transition-colors hover:bg-zinc-950/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px_circle_at_20%_20%, rgba(139,92,246,0.28), transparent 55%), radial-gradient(360px_circle_at_80%_40%, rgba(34,197,94,0.22), transparent 60%)",
                }}
              />
              <span className="relative inline-flex items-center gap-2">
                <FiCompass className="h-4 w-4 text-indigo-200" />
                Explore Skills
              </span>
            </motion.div>
          </Link>

          <Link
            href="/resume"
            className="inline-flex items-center justify-center rounded-full"
          >
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950/40 px-5 py-3 text-sm font-medium text-zinc-100 shadow-sm backdrop-blur transition hover:bg-zinc-950/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px_circle_at_20%_20%, rgba(56,189,248,0.22), transparent 55%), radial-gradient(360px_circle_at_80%_40%, rgba(59,130,246,0.18), transparent 60%)",
                }}
              />
              <span className="relative inline-flex items-center gap-2">
                <FiFileText className="h-4 w-4 text-sky-200" />
                Resume
              </span>
            </motion.div>
          </Link>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full"
          >
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950/40 px-5 py-3 text-sm font-medium text-zinc-100 shadow-sm backdrop-blur transition hover:bg-zinc-950/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px_circle_at_20%_20%, rgba(34,197,94,0.22), transparent 55%), radial-gradient(360px_circle_at_80%_40%, rgba(6,182,212,0.18), transparent 60%)",
                }}
              />
              <span className="relative inline-flex items-center gap-2">
                <FaLinkedin className="h-4 w-4 text-emerald-200" />
                View LinkedIn
              </span>
            </motion.div>
          </a>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {specialtyCards.map((c, idx) => (
            <motion.div
              key={c.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 + idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 p-4 shadow-sm backdrop-blur transition-colors hover:bg-zinc-950/60"
              style={{
                borderColor: c.accent + "33",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(520px_circle_at_12%_10%, ${c.accent}35, transparent 55%)`,
                }}
              />
              <div
                className="relative rounded-xl border border-white/10 bg-zinc-950/30 p-3"
                style={{
                  boxShadow: `0 0 0 1px rgba(255,255,255,0.06), 0 0 26px ${c.accent}14`,
                }}
              >
                <div className="flex items-start justify-between gap-3 text-sm text-zinc-300">
                  {c.title}
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: c.accent }}
                  />
                </div>
                <div className="mt-1 text-base font-semibold text-zinc-50">{c.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

