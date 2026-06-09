import React from 'react';
import { PricingTable } from '@clerk/clerk-react';

function Plan() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-24 text-center">
      
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 flex justify-center">
        <div className="h-64 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative">
        <h1 className="text-4xl font-semibold tracking-tight text-white">
          Choose your plan
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-white/60">
          Start for free and scale as you grow. Find the perfect plan for your
          content creation and AI-powered workflows.
        </p>

        {/* Pricing Table Wrapper */}
        <div className="mt-16 rbackdrop-blur-md ">
          <PricingTable
  appearance={{
    elements: {
      pricingTablePlanCard: {
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.12)',
      },

      pricingTablePlanCard__highlighted: {
        backgroundColor: 'rgba(250,204,21,0.08)', // ✅ ALLOWED
        boxShadow: 'inset 0 0 24px rgba(250,204,21,0.25)', // ✅ ALLOWED
        border: '1px solid rgba(250,204,21,0.45)',
      },
    },
  }}
/>

        </div>
      </div>

    </section>
  );
}

export default Plan;

