"use client";

import { createElement } from "react";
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
    ts: { set: "si", name: "SiTypescript" },
    js: { set: "si", name: "SiJavascript" },
    html: { set: "si", name: "SiHtml5" },
    css: { set: "si", name: "SiCss3" },
    redux: { set: "si", name: "SiRedux" },
    reduxToolkit: { set: "si", name: "SiRedux" },
    nodejs: { set: "si", name: "SiNodedotjs" },
    mui: { set: "si", name: "SiMaterialui" },
    antd: { set: "si", name: "SiAntdesign" },
    primereact: { set: "si", name: "SiReact" }, // Fallback until a specific PrimeReact mark is available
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
    const Icon = (FaIcons as Record<string, unknown>)[entry.name] as IconType | undefined;
    return Icon ?? FALLBACK_ICON;
  }

  const Icon = (SiIcons as Record<string, unknown>)[entry.name] as IconType | undefined;
  return Icon ?? FALLBACK_ICON;
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = getIcon(skill.iconKey);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.015 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 p-4 shadow-sm backdrop-blur transition-colors hover:bg-zinc-950/60"
    >
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full blur-xl transition group-hover:opacity-100"
        style={{ opacity: 0.6 }}
      />
      <div className="relative flex items-start gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-zinc-950/60"
          style={{
            boxShadow: `0 0 0 1px rgba(255,255,255,0.06), 0 0 28px ${skill.color}22`,
          }}
        >
          {createElement(Icon, { size: 22, style: { color: skill.color } })}
        </div>
        <div>
          <div className="text-sm font-semibold text-zinc-50">{skill.name}</div>
          <div className="mt-1 text-xs text-zinc-400">{skill.category}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsGrid() {
  const categories = getCategories(skills);

  return (
    <div className="mt-8">
      <div className="grid gap-8">
        {categories.map((cat) => (
          <section key={cat} className="scroll-mt-24">
            <h3 className="text-sm font-semibold tracking-wide text-zinc-200">
              {cat}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {skills
                .filter((s) => s.category === cat)
                .map((skill, idx) => (
                  <SkillCard key={skill.name} skill={skill} index={idx} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function getCategories(input: Skill[]) {
  const seen = new Set<string>();
  const out: Skill["category"][] = [];
  for (const s of input) {
    if (seen.has(s.category)) continue;
    seen.add(s.category);
    out.push(s.category);
  }
  return out;
}

