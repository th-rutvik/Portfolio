"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import InteractiveWaveBackground from "@/components/Background/InteractiveWaveBackground";
import { links } from "@/lib/siteData";
import { useMemo, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiMenu, FiPhoneCall, FiX } from "react-icons/fi";

function hexToRgba(hex: string, alpha: number) {
  const h = hex.trim().startsWith("#") ? hex.trim().slice(1) : hex.trim();
  if (h.length !== 6) return hex;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

function NavWaveLink({
  href,
  label,
  accent = "#8b5cf6",
}: {
  href: string;
  label: string;
  accent?: string;
}) {
  const pathname = usePathname();
  const active = useMemo(() => pathname === href, [pathname, href]);
  const [hovered, setHovered] = useState(false);
  const showWave = active || hovered;

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={[
        "relative inline-flex items-center rounded-xl px-2 py-1 text-sm transition-colors",
        active
          ? "text-zinc-50"
          : "text-zinc-300 hover:text-zinc-50",
      ].join(" ")}
      style={
        active
          ? {
              backgroundColor: hexToRgba(accent, 0.10),
            }
          : undefined
      }
    >
      <span className="relative z-10">{label}</span>

      {/* Animated snack line underline (Framer-style wave) */}
      {showWave ? (
        <div
          className="pointer-events-none absolute inset-x-2 bottom-0 h-2.5 overflow-hidden rounded-full"
          style={{ zIndex: 1 }}
        >
          <InteractiveWaveBackground
            strokeColor={hexToRgba(accent, active ? 0.95 : 0.75)}
            backgroundColor="transparent"
            waveSpeed={0.65}
            waveAmplitude={0.35}
            mouseInfluence={0.5}
            seed={0.35}
            resolution={0.25}
            lineSpacing={0.2}
            className="h-full w-full"
            style={{ opacity: 0.85 }}
          />
        </div>
      ) : null}
    </Link>
  );
}

function ExternalIconLink({
  href,
  label,
  accent,
  Icon,
  newTab = true,
}: {
  href: string;
  label: string;
  accent: string;
  Icon: React.ComponentType<{ className?: string }>;
  newTab?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noreferrer" : undefined}
      aria-label={label}
      title={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative inline-flex items-center justify-center rounded-xl p-2 text-zinc-300 transition-colors hover:text-zinc-50"
      style={
        hovered
          ? {
              backgroundColor: hexToRgba(accent, 0.1),
            }
          : undefined
      }
    >
      <Icon className="h-4 w-4" />
      <span className="sr-only">{label}</span>

      {hovered ? (
        <div
          className="pointer-events-none absolute inset-x-2 bottom-0 h-2.5 overflow-hidden rounded-full"
          style={{ zIndex: 1 }}
        >
          <InteractiveWaveBackground
            strokeColor={hexToRgba(accent, 0.85)}
            backgroundColor="transparent"
            waveSpeed={0.65}
            waveAmplitude={0.35}
            mouseInfluence={0.5}
            seed={0.35}
            resolution={0.25}
            lineSpacing={0.2}
            className="h-full w-full"
            style={{ opacity: 0.85 }}
          />
        </div>
      ) : null}
    </a>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NAV_ACCENTS: Record<string, string> = {
    "/": "#8b5cf6",
    "/skills": "#22c55e",
    "/experience": "#06b6d4",
    "/resume": "#f59e0b",
  };

  const currentLabel = useMemo(() => {
    const map: Record<string, string> = {
      "/": "Home",
      "/skills": "Skills",
      "/experience": "Experience",
      "/resume": "Resume",
    };
    return map[pathname] ?? "Page";
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-semibold tracking-wide text-zinc-50">
            Rutvik
          </Link>
          <div className="hidden text-xs font-medium text-zinc-400 sm:block">
            / {currentLabel}
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-4 sm:flex">
          <NavWaveLink
            href="/"
            label="Home"
            accent={NAV_ACCENTS["/"]}
          />
          <NavWaveLink
            href="/skills"
            label="Skills"
            accent={NAV_ACCENTS["/skills"]}
          />
          <NavWaveLink
            href="/experience"
            label="Experience"
            accent={NAV_ACCENTS["/experience"]}
          />
          <NavWaveLink
            href="/resume"
            label="Resume"
            accent={NAV_ACCENTS["/resume"]}
          />
          <div className="ml-1 flex items-center gap-1">
            <ExternalIconLink
              href={links.linkedin}
              label="LinkedIn"
              accent="#0ea5e9"
              Icon={FaLinkedin}
            />
            <ExternalIconLink
              href={links.github}
              label="GitHub"
              accent="#a78bfa"
              Icon={FaGithub}
            />
            <ExternalIconLink
              href={`tel:${links.phone}`}
              label={links.phone}
              accent="#22c55e"
              Icon={FiPhoneCall}
              newTab={false}
            />
            <ExternalIconLink
              href="mailto:ruchitprajapati2405@gmail.com"
              label="ruchitprajapati2405@gmail.com"
              accent="#f59e0b"
              Icon={FiMail}
              newTab={false}
            />
          </div>
        </nav>

        {/* Mobile nav */}
        <div className="flex items-center gap-2 sm:hidden">
          <div className="rounded-full border border-white/10 bg-zinc-950/40 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur">
            {currentLabel}
          </div>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-zinc-950/40 p-2 text-zinc-100 shadow-sm backdrop-blur transition hover:bg-zinc-950/70"
          >
            <FiMenu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="sm:hidden">
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-4 top-3 z-[60] w-[78vw] max-w-[420px] rounded-3xl border border-white/10 bg-zinc-950 p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-zinc-50">Navigate</div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-zinc-950/40 p-2 text-zinc-100 transition hover:bg-zinc-950/70"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 grid gap-2">
              {[
                { href: "/", label: "Home", accent: NAV_ACCENTS["/"] },
                { href: "/skills", label: "Skills", accent: NAV_ACCENTS["/skills"] },
                { href: "/experience", label: "Experience", accent: NAV_ACCENTS["/experience"] },
                { href: "/resume", label: "Resume", accent: NAV_ACCENTS["/resume"] },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 px-4 py-3 text-sm font-medium text-zinc-100 backdrop-blur transition hover:bg-zinc-950/65"
                  style={{ borderColor: `${item.accent}33` }}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(540px_circle_at_10%_20%, ${item.accent}30, transparent 55%)`,
                    }}
                  />
                </Link>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/40 p-2 backdrop-blur">
              <ExternalIconLink
                href={links.linkedin}
                label="LinkedIn"
                accent="#0ea5e9"
                Icon={FaLinkedin}
              />
              <ExternalIconLink
                href={links.github}
                label="GitHub"
                accent="#a78bfa"
                Icon={FaGithub}
              />
              <ExternalIconLink
                href={`tel:${links.phone}`}
                label={links.phone}
                accent="#22c55e"
                Icon={FiPhoneCall}
                newTab={false}
              />
              <ExternalIconLink
                href="mailto:ruchitprajapati2405@gmail.com"
                label="Email"
                accent="#f59e0b"
                Icon={FiMail}
                newTab={false}
              />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

