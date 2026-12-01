import React, { useState } from 'react';
import { Menu, X, Phone, HardHat } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Clients', href: '#clients' },
  { label: 'Process', href: '#process' },
  { label: 'Get Estimate', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-asphalt-950/85 backdrop-blur-lg">
      <div className="caution-stripe h-1 w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-jcb-400 text-asphalt-950 shadow-lg shadow-jcb-500/20">
            <HardHat className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-extrabold uppercase tracking-wider text-white">
              {businessConfig.shortBrand}
            </span>
            <span className="block text-[11px] font-medium text-slate-400">
              {businessConfig.serviceSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-jcb-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${businessConfig.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition hover:border-jcb-400/60 hover:text-jcb-400"
          >
            <Phone className="h-4 w-4 text-jcb-400" />
            <span>{businessConfig.phoneDisplay}</span>
          </a>
          <a
            href="#booking"
            className="rounded-xl bg-jcb-400 px-4 py-2 text-sm font-bold text-asphalt-950 shadow-lg shadow-jcb-500/20 transition hover:bg-jcb-500"
          >
            Book JCB
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 lg:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-asphalt-900 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-jcb-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={`tel:+${businessConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-jcb-400" />
              Call Now
            </a>
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-xl bg-jcb-400 px-3 py-2.5 text-sm font-bold text-asphalt-950"
            >
              Book JCB
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
