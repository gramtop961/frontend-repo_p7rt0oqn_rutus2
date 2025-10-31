import React from 'react';
import { Mic, Globe, Shield } from 'lucide-react';

const steps = [
  {
    icon: Mic,
    title: 'Natural conversations',
    desc: 'Streaming speech recognition, intent detection, and real-time responses with lifelike prosody.',
    accent: 'from-fuchsia-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Connect your systems',
    desc: 'Integrate CRM, ticketing, knowledge bases, and payments to resolve issues end-to-end.',
    accent: 'from-sky-500 to-indigo-500',
  },
  {
    icon: Shield,
    title: 'Secure & compliant',
    desc: 'PII redaction, audit trails, consent capture, and region-specific compliance baked in.',
    accent: 'from-emerald-500 to-teal-500',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-neutral-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
          <p className="mt-3 text-white/70">
            Every call is handled by an intelligent pipeline built for speed, accuracy, and delightful experiences.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className={`inline-flex rounded-xl bg-gradient-to-r ${s.accent} p-2.5 text-white/90`}>
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-white/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
