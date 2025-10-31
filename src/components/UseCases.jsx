import React, { useMemo, useState } from 'react';
import { Phone, Globe, Shield, Mic } from 'lucide-react';

const REGION_OPTIONS = [
  { key: 'india', label: 'India 🇮🇳' },
  { key: 'usa', label: 'USA 🇺🇸' },
  { key: 'uae', label: 'UAE 🇦🇪' },
];

const USE_CASES = {
  india: [
    {
      title: 'Banking & Fintech Support',
      desc: 'KYC, card disputes, loan status, EMI reminders with Hindi/English/Hinglish detection.',
      points: ['Regional accent understanding', 'RBI compliant recordings', 'Smart call deflection to WhatsApp'],
    },
    {
      title: 'E‑commerce & Logistics',
      desc: 'Order status, returns, rescheduling deliveries, and cash-on-delivery verification.',
      points: ['IVR replacement with natural conversation', 'Order lookup by phone number', 'Automated satisfaction surveys'],
    },
    {
      title: 'Telecom & Utilities',
      desc: 'Plan upgrades, bill explanations, outage notifications, and appointment bookings.',
      points: ['Handles high call volumes', 'Reads out personalized offers', 'Escalates to human with context'],
    },
  ],
  usa: [
    {
      title: 'Healthcare Scheduling',
      desc: 'Appointment booking, prescription refills, pre-visit screening with HIPAA-safe flows.',
      points: ['Insurance verification', 'No-show reminders', 'Transfers with call summary'],
    },
    {
      title: 'Travel & Hospitality',
      desc: 'Flight status, hotel bookings, loyalty queries, and disruption handling.',
      points: ['PCI-safe payments via secure links', 'Multi-channel follow-ups', 'Real-time sentiment tracking'],
    },
    {
      title: 'Retail & SaaS Support',
      desc: 'Password resets, order issues, billing queries, and product troubleshooting.',
      points: ['Knowledge-base grounding', 'Call deflection to self-serve', 'Effortless survey collection'],
    },
  ],
  uae: [
    {
      title: 'Banking & Government Services',
      desc: 'Account queries, traffic fines, visa status with English/Arabic support.',
      points: ['Arabic-English switching', 'Secure identity verification', 'Local compliance ready'],
    },
    {
      title: 'Real Estate & Facilities',
      desc: 'Property inquiries, maintenance requests, viewing bookings, rent reminders.',
      points: ['Tenant CRM integration', 'Automated follow-ups', 'WhatsApp confirmations'],
    },
    {
      title: 'Food & Delivery',
      desc: 'Order updates, address confirmations, catering requests for events.',
      points: ['Multi-accent Arabic support', 'Quick service routing', 'Auto-translate transcripts'],
    },
  ],
};

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function CaseCard({ title, desc, points }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-fuchsia-500/20 p-2 text-fuchsia-300">
          <Phone className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-medium text-white">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-white/70">{desc}</p>
      <ul className="mt-4 space-y-2 text-sm text-white/75">
        {points.map((p, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-fuchsia-400" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function UseCases() {
  const [region, setRegion] = useState('india');

  const languageNote = useMemo(() => {
    if (region === 'india') return 'Understands Hindi, English, Hinglish, and regional accents.';
    if (region === 'usa') return 'Understands US regional accents and Spanish bilingual flows.';
    return 'Understands Arabic and English; supports code‑switching seamlessly.';
  }, [region]);

  return (
    <section id="use-cases" className="relative bg-neutral-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
              <Globe className="h-4 w-4 text-sky-300" />
              Region-tailored playbooks
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Use cases by market</h2>
            <p className="mt-2 max-w-2xl text-white/70">
              Pre‑built flows optimized for regulations, languages, and customer expectations in each region.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REGION_OPTIONS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setRegion(key)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  region === key ? 'bg-fuchsia-500 text-white' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-sm text-white/70">
          <Mic className="h-4 w-4 text-emerald-300" /> {languageNote}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES[region].map((c, i) => (
            <CaseCard key={i} {...c} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm text-white/70">
                Need a custom flow? We connect to CRMs, ticketing, payments, and identity providers with secure webhooks.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>
                <Shield className="mr-1 h-3.5 w-3.5 text-emerald-300" /> Compliance-ready
              </Badge>
              <Badge>
                <Globe className="mr-1 h-3.5 w-3.5 text-sky-300" /> Multi-lingual
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
