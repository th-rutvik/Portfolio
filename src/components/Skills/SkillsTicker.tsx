 "use client";

import { useEffect, useMemo, useRef, useState, createElement } from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiCode } from "react-icons/fi";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";

import type { Skill } from "@/lib/siteData";
import { skills } from "@/lib/siteData";

const FALLBACK_ICON: IconType = FiCode;

function getIcon(iconKey?: string): IconType {
  if (!iconKey) return FALLBACK_ICON;

  const map: Record<string, { set: "fa" | "si"; name: string }> = {
    react: { set: "fa", name: "FaReact" },
    next: { set: "si", name: "SiNextdotjs" },
    nodejs: { set: "si", name: "SiNodedotjs" },
    ts: { set: "si", name: "SiTypescript" },
    js: { set: "si", name: "SiJavascript" },
    html: { set: "si", name: "SiHtml5" },
    css: { set: "si", name: "SiCss3" },
    redux: { set: "si", name: "SiRedux" },
    reduxToolkit: { set: "si", name: "SiRedux" },
    mui: { set: "si", name: "SiMaterialui" },
    antd: { set: "si", name: "SiAntdesign" },
    primereact: { set: "si", name: "SiReact" },
    scss: { set: "si", name: "SiSass" },
    axios: { set: "si", name: "SiAxios" },
    chartjs: { set: "si", name: "SiChartdotjs" },
    jest: { set: "si", name: "SiJest" },
    enzyme: { set: "si", name: "SiJest" },
    cucumber: { set: "si", name: "SiJest" },
    git: { set: "si", name: "SiGit" },
    github: { set: "si", name: "SiGithub" },
    postman: { set: "si", name: "SiPostman" },
    figma: { set: "si", name: "SiFigma" },
    jira: { set: "si", name: "SiJira" },
    trello: { set: "si", name: "SiTrello" },
    vscode: { set: "si", name: "SiVisualstudiocode" },
    cursor: { set: "fa", name: "FaCode" },
    signalr: { set: "si", name: "SiSignalr" },
    ably: { set: "si", name: "SiAbly" },
    cwv: { set: "si", name: "SiSpeedtest" },
    lighthouse: { set: "si", name: "SiGooglepagespeedinsights" },
    codesplit: { set: "si", name: "SiDjango" },
    bundle: { set: "si", name: "SiWebpack" },
  };

  const entry = map[iconKey];
  if (!entry) return FALLBACK_ICON;

  if (entry.set === "fa") {
    const Icon = (FaIcons as Record<string, unknown>)[entry.name] as
      | IconType
      | undefined;
    return Icon ?? FALLBACK_ICON;
  }

  const Icon = (SiIcons as Record<string, unknown>)[entry.name] as
    | IconType
    | undefined;
  return Icon ?? FALLBACK_ICON;
}

function TickerItem({ skill }: { skill: Skill }) {
  const Icon = getIcon(skill.iconKey);
  return (
    <div
      className="group relative flex w-auto max-w-none whitespace-nowrap items-center gap-2 rounded-full border border-white/10 bg-zinc-950/40 px-4 py-2 shadow-sm backdrop-blur transition hover:bg-zinc-950/70"
      style={{
        borderColor: `${skill.color}22`,
      }}
    >
      <div
        className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-zinc-900/10 dark:bg-white/5"
        style={{
          boxShadow: `0 0 0 1px rgba(255,255,255,0.06), 0 0 18px ${skill.color}22`,
        }}
      >
        {createElement(Icon, { size: 16, style: { color: skill.color } })}
      </div>
      <span className="text-sm font-medium text-zinc-100">
        {skill.name}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${skill.color}22, transparent 55%)`,
        }}
      />
    </div>
  );
}

function wrapCircular(el: HTMLDivElement) {
  const third = el.scrollWidth / 3;
  if (el.scrollLeft >= third * 2) el.scrollLeft -= third;
  if (el.scrollLeft <= third * 0.05) el.scrollLeft += third;
}

export default function SkillsTicker() {
  const loopSkills = useMemo(() => [...skills, ...skills, ...skills], []);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const wheelTimeoutRef = useRef<number | null>(null);

  const [paused, setPaused] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
    );
  });

  const speedPxPerSec = 44;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const third = el.scrollWidth / 3;
    el.scrollLeft = third;
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const tick = (ts: number) => {
      const last = lastTsRef.current || ts;
      const dt = Math.min(0.05, (ts - last) / 1000);
      lastTsRef.current = ts;

      if (!paused && !dragRef.current.active) {
        el.scrollLeft += speedPxPerSec * dt;
        wrapCircular(el);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [paused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: "transform, opacity" }}
      className="relative mt-10 w-[calc(100%+2rem)] -mx-4 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-3 backdrop-blur max-w-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-zinc-950/90 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-zinc-950/90 to-transparent" />

      <div
        ref={scrollerRef}
        className="relative z-10 flex items-center gap-4 overflow-x-auto px-2 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onWheel={(e) => {
          const el = scrollerRef.current;
          if (!el) return;
          setPaused(true);

          // Convert vertical wheel to horizontal scroll for convenience.
          el.scrollLeft += e.deltaX + e.deltaY;
          wrapCircular(el);

          if (wheelTimeoutRef.current) window.clearTimeout(wheelTimeoutRef.current);
          wheelTimeoutRef.current = window.setTimeout(() => setPaused(false), 700);
        }}
        onPointerDown={(e) => {
          const el = e.currentTarget;
          setPaused(true);
          dragRef.current.active = true;
          dragRef.current.startX = e.clientX;
          dragRef.current.startScrollLeft = el.scrollLeft;
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const el = scrollerRef.current;
          if (!el || !dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.startX;
          el.scrollLeft = dragRef.current.startScrollLeft - dx;
          wrapCircular(el);
        }}
        onPointerUp={(e) => {
          const el = scrollerRef.current;
          dragRef.current.active = false;
          if (el) wrapCircular(el);

          // Resume after release so the user can continue manually.
          window.setTimeout(() => setPaused(false), 500);
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
      >
        {loopSkills.map((skill, idx) => (
          <div key={`${skill.name}-${idx}`}>
            <TickerItem skill={skill} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

