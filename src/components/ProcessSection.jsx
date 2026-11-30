import React from 'react';
import { processSteps } from '../config/businessConfig';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-white/5 bg-asphalt-900 bg-blueprint-grid bg-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
            Simple Workflow
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            How Site Booking Works
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="glass-panel rounded-2xl p-6 transition hover:border-jcb-400/40"
            >
              <span className="font-display text-4xl font-extrabold text-jcb-400/90">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
