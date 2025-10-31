import React from 'react';
import { Rocket, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section id="demo" className="relative overflow-hidden bg-neutral-950 py-20 text-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.15)_0%,rgba(59,130,246,0.12)_30%,rgba(0,0,0,0.8)_75%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                <Rocket className="h-4 w-4 text-fuchsia-300" /> Ready in days, not months
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Launch your AI voice agent pilot
              </h3>
              <p className="mt-2 text-white/70">
                Get a tailored voice agent for your market with integrations, analytics, and human handoff.
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-lg bg-fuchsia-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-fuchsia-500/30 transition hover:bg-fuchsia-600"
              >
                Get started
              </a>
              <a
                href="tel:+10000000000"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" /> Talk to sales
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-6 text-center text-white/60">
        <p className="text-xs">By proceeding you agree to our terms and privacy policy. Calls may be recorded for training and quality.</p>
      </div>
    </section>
  );
}
