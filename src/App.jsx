import React from 'react';
import Hero from './components/Hero';
import UseCases from './components/UseCases';
import HowItWorks from './components/HowItWorks';
import CTA from './components/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Hero />
      <UseCases />
      <HowItWorks />
      <CTA />
    </div>
  );
}
