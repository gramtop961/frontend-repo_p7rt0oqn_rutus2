import React from 'react';
import Spline from '@splinetool/react-spline';
import { Headphones } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-neutral-950 text-white overflow-hidden">
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/4cHQr84zOGAHOehh/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
        {/* Soft radial gradient to blend with the 3D scene */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,119,198,0.2)_0%,rgba(59,130,246,0.12)_30%,rgba(236,72,153,0.08)_55%,rgba(0,0,0,0.6)_85%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-32 lg:py-36">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 backdrop-blur">
          <Headphones className="h-4 w-4 text-fuchsia-300" />
          <span className="text-xs text-white/80">AI Voice Agent for Global Customer Care</span>
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          Human-grade voice support for India, USA, and UAE
        </h1>
        <p className="mt-5 max-w-2xl text-white/70 text-lg">
          Always-on, multilingual voice agents that understand accents, switch languages,
          and resolve issues end-to-end. Delight customers while cutting average handle time.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#demo"
            className="inline-flex items-center justify-center rounded-lg bg-fuchsia-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-fuchsia-500/30 transition hover:bg-fuchsia-600"
          >
            Book a demo
          </a>
          <a
            href="#use-cases"
            className="inline-flex items-center justify-center rounded-lg bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
          >
            Explore use cases
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6 text-white/60">
          <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-400" />24/7 availability</div>
          <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-sky-400" />Accent & language aware</div>
          <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-amber-400" />Secure & compliant</div>
        </div>
      </div>
    </section>
  );
}
