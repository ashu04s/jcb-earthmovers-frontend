import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Clock, MapPin } from 'lucide-react';
import Excavator3DScene from './Excavator3DScene';
import { businessConfig } from '../config/businessConfig';

export default function HeroSection() {
  const quickWhatsappUrl = `https://wa.me/${businessConfig.whatsappRaw}?text=${encodeURIComponent(
    'Namaste! Mujhe JCB / Earthmoving work ke liye inquiry karni hai.'
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-asphalt-950 bg-blueprint-grid bg-grid pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      {/* Ambient Amber Glow */}
      <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-jcb-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-jcb-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-jcb-400/30 bg-jcb-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-jcb-400">
              <MapPin className="h-3.5 w-3.5" />
              Serving {businessConfig.serviceArea}
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Heavy-Duty <span className="text-jcb-400">JCB &amp; Earthmoving</span> For Every Site
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Basement excavation (<span className="text-white font-medium">basement khodna</span>),
              soil lifting &amp; dumper loading (<span className="text-white font-medium">mitti uthana</span>),
              plot leveling, and complete site clearing with experienced operators and reliable machines.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-jcb-400 px-6 py-3.5 text-base font-bold text-asphalt-950 shadow-xl shadow-jcb-500/25 transition hover:bg-jcb-500"
              >
                Get Free Estimate
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-base font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Direct
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Skilled Operators</p>
                  <p className="text-xs text-slate-400">Safe &amp; accurate digging</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Flexible Billing</p>
                  <p className="text-xs text-slate-400">Hourly, shift or contract</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Fast Site Dispatch</p>
                  <p className="text-xs text-slate-400">Ready for urgent work</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3D Interactive Scene Column */}
          <div className="lg:col-span-6">
            <Excavator3DScene />
          </div>
        </div>
      </div>
    </section>
  );
}
