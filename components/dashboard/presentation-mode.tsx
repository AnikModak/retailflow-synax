"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X, Zap } from "lucide-react";

export function PresentationMode() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("retailflow:presentation", handler);
    return () => window.removeEventListener("retailflow:presentation", handler);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-neutral-950/95 text-white overflow-y-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 md:py-12">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary-300 font-bold">RetailFlow</p>
              <h2 className="text-xl font-bold">Judge-ready presentation mode</h2>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10" aria-label="Close presentation mode">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <StoryCard number="01" title="The problem" text="Retail teams can see what sold yesterday. The harder decision is knowing what demand is coming next and what action to take." />
          <StoryCard number="02" title="The prediction" text="RetailFlow backtests an explainable trend + weekly-seasonality forecast against a simple recent-average baseline." />
          <StoryCard number="03" title="The decision" text="Risk combines demand pressure, stock coverage and supplier lead-time exposure into a transparent 0–100 priority score." />
          <StoryCard number="04" title="The differentiator" text="Managers can stress-test +10%, +20% or +30% demand and immediately see risk and replenishment changes." />
        </div>

        <div className="mt-8 rounded-3xl border border-primary-400/30 bg-primary-500/10 p-7">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-300">30-second closing</p>
          <p className="text-2xl md:text-4xl font-black leading-tight mt-3">
            RetailFlow turns historical retail data into an explainable decision — before the stockout happens.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mt-7">
            {["Forecast demand", "Explain risk", "Simulate action"].map((x) => (
              <div key={x} className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-300" />
                <span className="font-semibold">{x}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => { setOpen(false); document.getElementById("scenario")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-primary">
            Open live scenario <ArrowRight className="w-4 h-4 inline ml-1" />
          </button>
          <button onClick={() => { setOpen(false); document.getElementById("forecast")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl border border-white/20 px-4 py-2 font-semibold hover:bg-white/10">
            Show forecast
          </button>
        </div>
      </div>
    </div>
  );
}

function StoryCard({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <p className="text-sm font-black text-primary-300">{number}</p>
      <h3 className="text-xl font-bold mt-2">{title}</h3>
      <p className="text-sm md:text-base text-white/70 leading-6 mt-2">{text}</p>
    </div>
  );
}
