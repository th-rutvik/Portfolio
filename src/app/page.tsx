import HeroEarthParticles from "@/components/Hero/HeroEarthParticles";
import HeroIntroEnhanced from "@/components/Home/HeroIntroEnhanced";
import SkillsTicker from "@/components/Skills/SkillsTicker";
import WhatYouCanExpectEnhanced from "@/components/Home/WhatYouCanExpectEnhanced";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-68px)] overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_20%_20%,rgba(99,102,241,0.14),transparent_45%),radial-gradient(900px_circle_at_80%_30%,rgba(34,197,94,0.10),transparent_50%)] dark:hidden" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_20%_20%,rgba(99,102,241,0.25),transparent_40%),radial-gradient(900px_circle_at_80%_30%,rgba(34,197,94,0.15),transparent_45%),linear-gradient(to_bottom,rgba(0,0,0,0),rgba(0,0,0,0.55))] hidden dark:block" />

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <HeroIntroEnhanced />

          <div className="hidden lg:block">
            <HeroEarthParticles />
          </div>
        </div>

        <SkillsTicker />

        <WhatYouCanExpectEnhanced />
      </div>
    </div>
  );
}
