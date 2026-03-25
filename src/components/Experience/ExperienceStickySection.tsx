"use client";

import type { ExperienceItem } from "@/lib/siteData";
import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import InteractiveWaveBackground from "@/components/Background/InteractiveWaveBackground";

function normalizeHex(hex: string) {
  const h = hex.trim();
  if (!h.startsWith("#")) return null;
  if (h.length === 4) {
    const r = h[1];
    const g = h[2];
    const b = h[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  if (h.length === 7) return h.toLowerCase();
  return null;
}

function hexWithAlpha(hex: string, alpha01: number) {
  const base = normalizeHex(hex);
  if (!base) return undefined;
  const a = Math.max(0, Math.min(1, alpha01));
  const aa = Math.round(a * 255)
    .toString(16)
    .padStart(2, "0");
  return `${base}${aa}`;
}

export default function ExperienceStickySection({ item }: { item: ExperienceItem }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });

  const accent = useMemo(() => normalizeHex(item.companyAccent) ?? "#6366f1", [item.companyAccent]);
  const accentSoft = useMemo(() => hexWithAlpha(accent, 0.14), [accent]);
  const accentSofter = useMemo(() => hexWithAlpha(accent, 0.08), [accent]);

  return (
    <section
      ref={ref}
      className="group sticky top-[56px] h-[calc(100vh-56px)] w-full overflow-hidden bg-zinc-950"
    >
      {/* background layer */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-28 -top-28 h-72 w-72 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90"
          style={{
            background: `radial-gradient(circle, ${accentSoft ?? "#6366f11f"}, transparent 65%)`,
          }}
        />
        <div
          className="absolute -bottom-36 -right-20 h-[22rem] w-[22rem] rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90"
          style={{
            background: `radial-gradient(circle, ${accentSofter ?? "#6366f114"}, transparent 65%)`,
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Animated wave lines behind the card */}
      <div className="pointer-events-none absolute inset-0" style={{ zIndex: 0 }}>
        <InteractiveWaveBackground
          strokeColor={hexWithAlpha(accent, 0.22) ?? accent}
          backgroundColor="transparent"
          waveSpeed={0.5}
          waveAmplitude={0.6}
          mouseInfluence={0.55}
          seed={0.35}
          resolution={0.55}
          lineSpacing={0.45}
          aria-hidden="true"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 py-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-6 shadow-sm backdrop-blur-sm transition-colors duration-300 hover:bg-zinc-950/55 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(820px_circle_at_18%_10%, ${hexWithAlpha(accent, 0.22) ?? `${accent}38`}, transparent 55%)`,
            }}
          />

          {/* top: title left, experience (dates) right */}
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <h2 className="mt-0 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
                {item.role}
              </h2>
            </div>

            <div className="sm:text-right">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 text-sm font-medium text-zinc-200 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
                {item.start} — {item.end}
              </div>
            </div>
          </div>

          {/* bottom: company name + rectangular logo */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-start">
            <div
              className="flex h-12 w-20 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/60 p-2 shadow-sm"
              style={{ boxShadow: `0 18px 60px ${hexWithAlpha(accent, 0.18) ?? "#00000012"}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.companyLogoSrc}
                alt={`${item.company} logo`}
                width={64}
                height={32}
                className="h-full w-full object-contain"
              />
            </div>

            <a
              href={item.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-base font-semibold text-zinc-50 underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/60"
            >
              {item.company}
              <FiArrowUpRight className="opacity-70" />
            </a>
          </div>

          {/* highlights */}
          <div className="mt-8 space-y-3">
            {item.highlights.map((h, i) => {
              const shade = 0.95 - i * 0.12; // slightly different shade per line
              const iconColor = hexWithAlpha(accent, Math.max(0.35, Math.min(1, shade)));
              const barColor = hexWithAlpha(accent, Math.max(0.18, Math.min(0.55, shade * 0.55)));

              return (
                <motion.div
                  key={`${item.company}-h-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.45, delay: 0.12 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6 }}
                  className="flex gap-3 transition-colors"
                >
                  <div className="mt-1 flex items-start gap-3">
                    <div className="h-6 w-1 rounded-full" style={{ backgroundColor: barColor }} />
                    <FiCheckCircle className="mt-0.5 shrink-0" style={{ color: iconColor }} />
                  </div>
                  <div className="text-base leading-7 text-zinc-200 sm:text-lg">
                    {h}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-xs font-medium tracking-wide text-zinc-400">
            Scroll down for next
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

