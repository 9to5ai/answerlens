import type { Metadata } from "next";
import MvpSimulator from "@/components/mvp-simulator";

export const metadata: Metadata = {
  title: "AnswerLens — LLM visibility intelligence demo",
  description:
    "A premium demo for measuring how brands appear inside LLM-generated answers across visibility, recommendation, citations, trust, and competitive framing.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-[-10rem] h-[24rem] bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_50%)]" />
        <div className="absolute left-1/2 top-[22rem] h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-[-10rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-6 md:px-8 lg:px-10">
        <header className="sticky top-4 z-30 rounded-3xl border border-white/10 bg-slate-950/75 px-5 py-4 backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">AnswerLens</p>
              <p className="mt-1 text-sm text-slate-300">LLM visibility intelligence for brands, agencies, and regulated teams</p>
            </div>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
              {[
                ["Demo", "#demo"],
                ["Platforms", "#platforms"],
                ["Prompt library", "#prompt-library"],
                ["Framework", "#framework"],
                ["Roadmap", "#roadmap"],
              ].map(([label, href]) => (
                <a key={label} href={href} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-white">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <MvpSimulator />

        <footer className="border-t border-white/10 py-8 text-sm text-slate-400">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>Illustrative demo data only. The point is to make the opportunity concrete enough to sell.</p>
            <p>Built as a VC / client demo mockup for LLM visibility intelligence.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
