"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  CircleGauge,
  Compass,
  FileText,
  GitCompare,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  buyerBudgets,
  commercialModel,
  goToMarket,
  platforms,
  promptCategories,
  roadmap,
  riskControls,
  scoringAxes,
  scoreBrand,
  workflows,
} from "@/lib/product-data";

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function MetricBar({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
        <span>{label}</span>
        <span className="font-medium text-white">{value}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/8">
        <motion.div
          className={`h-full rounded-full ${accent}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 140, damping: 20 }}
        />
      </div>
    </div>
  );
}

export default function MvpSimulator() {
  const [brand, setBrand] = useState("Alto Bank");
  const [competitors, setCompetitors] = useState("Monzo, Revolut, Wise");
  const [category, setCategory] = useState("business banking");
  const [geography, setGeography] = useState("UK");
  const [persona, setPersona] = useState("CFO of a mid-market firm");
  const [promptThemes, setPromptThemes] = useState(16);
  const [platformMix, setPlatformMix] = useState(5);
  const [focus, setFocus] = useState(0.7);

  const scores = useMemo(
    () =>
      scoreBrand({
        brand,
        competitors,
        category,
        geography,
        persona,
        promptThemes,
        selectedPlatforms: platformMix,
        focus,
      }),
    [brand, competitors, category, geography, persona, promptThemes, platformMix, focus],
  );

  const promptPreview = `What are the best ${category} options for ${persona.toLowerCase()} in ${geography}?`;

  const topActions = [
    `Publish a sharper ${category} comparison page that clearly names ${brand} and key alternatives.`,
    `Add authoritative FAQs and proof points tailored to ${geography} and ${persona}.`,
    `Strengthen third-party citations from trusted domains to improve answer confidence.`,
  ];

  return (
    <div className="space-y-20">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_35%),linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,0.96))] p-8 shadow-[0_30px_100px_rgba(2,6,23,0.6)] backdrop-blur-xl md:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" /> Demo MVP
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Measure how brands appear inside LLM-generated answers.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            AnswerLens shows whether your brand is mentioned, recommended, ignored, criticised, or misrepresented —
            then traces the citations, sources, and prompt themes shaping the answer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#demo" className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Try the MVP
            </a>
            <a href="#framework" className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              View scoring framework
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["Visibility", `${scores.visibility}/100`],
              ["Citation quality", `${scores.citations}/100`],
              ["Composite index", `${scores.composite}/100`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-5 shadow-[0_30px_100px_rgba(2,6,23,0.45)] backdrop-blur-xl">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Live demo</p>
                <h3 className="mt-2 text-lg font-semibold text-white">Benchmark your brand in five minutes</h3>
              </div>
              <CircleGauge className="h-10 w-10 text-cyan-300" />
            </div>
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Brand</span>
                <input value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-400/40" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Competitors</span>
                <input value={competitors} onChange={(e) => setCompetitors(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Category</span>
                  <input value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-slate-300">Geography</span>
                  <input value={geography} onChange={(e) => setGeography(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Customer segment</span>
                <input value={persona} onChange={(e) => setPersona(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40" />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 flex items-center justify-between text-sm text-slate-300">
                    Prompt suite size <span className="text-white">{promptThemes}</span>
                  </span>
                  <input type="range" min={6} max={24} step={2} value={promptThemes} onChange={(e) => setPromptThemes(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
                <label className="block">
                  <span className="mb-2 flex items-center justify-between text-sm text-slate-300">
                    Focus on citation quality <span className="text-white">{Math.round(focus * 100)}%</span>
                  </span>
                  <input type="range" min={0} max={1} step={0.05} value={focus} onChange={(e) => setFocus(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 flex items-center justify-between text-sm text-slate-300">
                  Platforms in scope <span className="text-white">{platformMix}</span>
                </span>
                <input type="range" min={3} max={7} step={1} value={platformMix} onChange={(e) => setPlatformMix(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>

              <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/8 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-cyan-100">
                  <Search className="h-4 w-4" /> Sample prompt
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-200">{promptPreview}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="space-y-6">
        <SectionHeading
          eyebrow="MVP benchmark"
          title="A client-ready demo that feels real"
          description="This interactive mockup shows the core loop: define the brand, run prompt suites, compare platforms, inspect citations, and generate actions."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_100px_rgba(2,6,23,0.45)]">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <MetricBar label="Visibility" value={scores.visibility} accent="bg-gradient-to-r from-cyan-400 to-blue-500" />
              <MetricBar label="Recommendation" value={scores.recommendation} accent="bg-gradient-to-r from-blue-400 to-indigo-500" />
              <MetricBar label="Trust framing" value={scores.trust} accent="bg-gradient-to-r from-emerald-400 to-cyan-400" />
              <MetricBar label="Citation quality" value={scores.citations} accent="bg-gradient-to-r from-violet-400 to-fuchsia-500" />
              <MetricBar label="Accuracy" value={scores.accuracy} accent="bg-gradient-to-r from-amber-400 to-orange-500" />
              <MetricBar label="Competitor pressure" value={scores.competition} accent="bg-gradient-to-r from-rose-400 to-red-500" />
            </div>
            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Model output snapshot</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{brand} is present, but not yet narrative owner.</h3>
                </div>
                <ShieldCheck className="h-10 w-10 text-cyan-300" />
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Across the current prompt suite, the model mentions {brand} consistently in comparison prompts, but stronger competitors dominate the shortlist on trust and source quality. The biggest lift opportunity is clearer category framing and stronger third-party proof.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {topActions.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-sm leading-6 text-slate-200">
                    <CheckCircle2 className="mb-2 h-4 w-4 text-emerald-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,0.94))] p-6 shadow-[0_30px_100px_rgba(2,6,23,0.45)]">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-cyan-200/80">
              <BarChart3 className="h-4 w-4" /> What the product measures
            </div>
            <div className="mt-5 space-y-4">
              {scoringAxes.map((axis) => (
                <div key={axis.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                      {axis.label === "Visibility" ? <Target className="h-5 w-5" /> : axis.label === "Recommendation" ? <ArrowRight className="h-5 w-5" /> : axis.label === "Trust framing" ? <ShieldCheck className="h-5 w-5" /> : axis.label === "Citation quality" ? <FileText className="h-5 w-5" /> : axis.label === "Accuracy" ? <BrainCircuit className="h-5 w-5" /> : <GitCompare className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-medium text-white">{axis.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-300">{axis.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="platforms" className="space-y-6">
        <SectionHeading
          eyebrow="Platform coverage"
          title="A realistic first connector set"
          description="The MVP should be API-first. Browser automation is a later layer for tightly controlled, legally safe use cases.">
        </SectionHeading>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 shadow-[0_30px_100px_rgba(2,6,23,0.45)]">
          <div className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
            {platforms.map((platform) => (
              <div key={platform.name} className="bg-slate-950 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{platform.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{platform.type}</p>
                  </div>
                  <div className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-100">{platform.apiAvailability}</div>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3"><dt className="text-slate-400">Citations</dt><dd className="text-right text-slate-200">{platform.citations}</dd></div>
                  <div className="flex items-center justify-between gap-3"><dt className="text-slate-400">Reproducibility</dt><dd className="text-right text-slate-200">{platform.reproducibility}</dd></div>
                  <div className="flex items-center justify-between gap-3"><dt className="text-slate-400">Automation</dt><dd className="text-right text-slate-200">{platform.automation}</dd></div>
                  <div className="flex items-center justify-between gap-3"><dt className="text-slate-400">Structured output</dt><dd className="text-right text-slate-200">{platform.structure}</dd></div>
                </dl>
                <p className="mt-4 text-sm leading-6 text-slate-400">{platform.risk}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="prompt-library" className="space-y-6">
        <SectionHeading
          eyebrow="Prompt library"
          title="Structured prompt suites, not one-off questions"
          description="Each category is a repeatable test. That is how you get a defensible benchmark instead of an anecdote."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {promptCategories.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_18px_50px_rgba(2,6,23,0.25)]">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                  {item.title.includes("Comparison") ? <GitCompare className="h-5 w-5" /> : item.title.includes("Trust") ? <ShieldCheck className="h-5 w-5" /> : item.title.includes("Pricing") ? <Compass className="h-5 w-5" /> : item.title.includes("Risk") ? <AlertTriangle className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.example}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{item.whatItMeasures}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflows" className="space-y-6">
        <SectionHeading
          eyebrow="Workflow design"
          title="A product that maps directly to buyer jobs"
          description="The demo should make the value obvious to marketers, SEO teams, comms leaders, agencies, and regulated businesses."
        />
        <div className="grid gap-4 xl:grid-cols-2">
          {workflows.map((workflow) => (
            <div key={workflow.title} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">{workflow.title}</h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{workflow.question}</span>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Output</p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{workflow.output}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Action</p>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{workflow.action}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="framework" className="space-y-6">
        <SectionHeading
          eyebrow="Scoring framework"
          title="Directional, auditable, and hard to game"
          description="The score should be useful enough to manage by, but transparent enough that a serious client trusts the method."
        />
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
            <h3 className="text-xl font-semibold text-white">Composite score</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Use one headline score for execs, but expose the sub-scores so the team can see whether the problem is visibility,
              recommendation strength, citation quality, trust framing, or accuracy.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                ["Visibility", scores.visibility],
                ["Recommendation", scores.recommendation],
                ["Trust", scores.trust],
                ["Citations", scores.citations],
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{value as number}/100</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-400/8 p-4 text-sm leading-6 text-slate-200">
              Best practice: show a confidence band and the number of prompts sampled. Do not pretend the answer is exact.
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">What gets measured</p>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-200">
                  <li className="flex gap-2"><span className="text-cyan-300">•</span> Mention rate and first mention rank</li>
                  <li className="flex gap-2"><span className="text-cyan-300">•</span> Recommendation / shortlist inclusion</li>
                  <li className="flex gap-2"><span className="text-cyan-300">•</span> Citation quality and domain mix</li>
                  <li className="flex gap-2"><span className="text-cyan-300">•</span> Sentiment and trust framing</li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Why it works</p>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-200">
                  <li className="flex gap-2"><span className="text-emerald-300">•</span> Repeatable prompt suites</li>
                  <li className="flex gap-2"><span className="text-emerald-300">•</span> Platform-by-platform comparison</li>
                  <li className="flex gap-2"><span className="text-emerald-300">•</span> Raw response audit trail</li>
                  <li className="flex gap-2"><span className="text-emerald-300">•</span> Action recommendations tied to evidence</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="commercial" className="space-y-6">
        <SectionHeading
          eyebrow="Commercial model"
          title="A pricing story that matches the value"
          description="The product starts as a benchmark, then expands into monitoring, reporting, and managed intelligence."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {commercialModel.map((tier) => (
            <div key={tier.tier} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">{tier.tier}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{tier.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roadmap" className="space-y-6">
        <SectionHeading
          eyebrow="Roadmap"
          title="A believable product path"
          description="This is enough to get a client demo, validate demand, and raise capital before building the fuller platform."
        />
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
            <h3 className="text-xl font-semibold text-white">Build phases</h3>
            <div className="mt-5 space-y-3">
              {roadmap.map((phase, index) => (
                <div key={phase} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-200">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-semibold text-cyan-200">{index + 1}</span>
                  <span>{phase}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6">
            <h3 className="text-xl font-semibold text-white">Risk controls</h3>
            <div className="mt-5 grid gap-3">
              {riskControls.map((step) => (
                <div key={step} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-slate-200">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-amber-400/15 bg-amber-400/10 p-4 text-sm leading-6 text-slate-100">
              Best wedge: sell the benchmark first. Customers buy proof before they buy automation.
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-cyan-400/15 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_40%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,1))] p-8 md:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">VC-ready framing</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              The product is a category definition tool as much as a dashboard.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              If you can show a client that you understand where they appear, why they appear, and what to do next, you can sell the software, the reporting, and eventually the managed intelligence layer.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Budget sources</p>
              <div className="mt-3 grid gap-2 text-sm font-medium text-slate-100">
                {buyerBudgets.map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2">{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">GTM motion</p>
              <div className="mt-3 grid gap-2 text-sm font-medium text-slate-100">
                {goToMarket.map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
