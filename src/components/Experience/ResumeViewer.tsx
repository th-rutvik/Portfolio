import { resume } from "@/lib/siteData";

export default function ResumeViewer() {
  return (
    <section className="group relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-5 shadow-sm backdrop-blur transition-colors hover:bg-zinc-950/55 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(720px_circle_at_18%_10%, rgba(34,197,94,0.16), transparent 55%), radial-gradient(620px_circle_at_80%_50%, rgba(6,182,212,0.14), transparent 60%)",
        }}
      />
      <div className="flex items-center justify-between gap-4">
        <div className="relative">
          <h3 className="text-xl font-semibold text-zinc-50">Resume</h3>
          <p className="mt-1 text-sm text-zinc-300">
            Preview and download the full PDF.
          </p>
        </div>

        <a
          href={resume.src}
          download={resume.fileName}
          className="relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950/40 px-4 py-2 text-sm font-medium text-zinc-100 shadow-sm backdrop-blur transition hover:bg-zinc-950/70"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity hover:opacity-100"
            style={{
              background:
                "radial-gradient(420px_circle_at_20%_20%, rgba(59,130,246,0.20), transparent 55%), radial-gradient(360px_circle_at_80%_40%, rgba(168,85,247,0.16), transparent 60%)",
            }}
          />
          <span className="relative">Download</span>
        </a>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/30">
        <iframe
          src={resume.src}
          title="Resume PDF"
          className="h-[70vh] w-full"
        />
      </div>
    </section>
  );
}

