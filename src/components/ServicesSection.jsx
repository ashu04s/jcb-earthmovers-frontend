import React from 'react';
import {
  Layers,
  Truck,
  Maximize2,
  GitCommitHorizontal,
  Trash2,
  Route,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { servicesData } from '../config/businessConfig';

const SERVICE_ICONS = {
  'basement-excavation': Layers,
  'soil-lifting': Truck,
  'plot-leveling': Maximize2,
  'foundation-trenching': GitCommitHorizontal,
  'debris-removal': Trash2,
  'road-site-prep': Route,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="border-t border-white/5 bg-asphalt-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
              Our Core Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Complete JCB &amp; Excavation Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            From tight residential basement cutting to bulk soil shifting and site clearing, every
            job is handled with precision and clean execution.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Layers;
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-asphalt-950/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-jcb-400/50 hover:shadow-xl hover:shadow-jcb-500/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-jcb-400/15 text-jcb-400 transition group-hover:bg-jcb-400 group-hover:text-asphalt-950">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                      {service.localTag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-jcb-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#booking"
                  onClick={() => onSelectService(service.title)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-jcb-400 transition hover:text-jcb-500"
                >
                  Request Rate for This Work
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
