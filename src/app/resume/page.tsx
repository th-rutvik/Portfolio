import ResumeViewer from "@/components/Experience/ResumeViewer";

export default function ResumePage() {
  return (
    <div className="relative mx-auto w-full max-w-6xl overflow-hidden px-4 py-10 sm:py-12">
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-28 h-[26rem] w-[26rem] rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 text-xs font-medium tracking-wide text-zinc-200 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          Resume
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Resume
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-300">
          View the PDF directly in the browser or download it.
        </p>
      </div>

      <ResumeViewer />
    </div>
  );
}

