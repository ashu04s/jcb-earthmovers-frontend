import React from 'react';
import { HardHat, Phone, Mail, MapPin } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-asphalt-900 pb-24 pt-14 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-jcb-400 text-asphalt-950">
                <HardHat className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold uppercase tracking-wider text-white">
                  {businessConfig.shortBrand}
                </p>
                <p className="text-xs text-slate-400">{businessConfig.serviceSubtitle}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {businessConfig.footerPromise}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-jcb-400">
              {businessConfig.slogan}
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href="#services" className="transition hover:text-jcb-400">
                  JCB, Hywa &amp; Excavation Services
                </a>
              </li>
              <li>
                <a href="#fleet" className="transition hover:text-jcb-400">
                  Equipment &amp; Machinery
                </a>
              </li>
              <li>
                <a href="#clients" className="transition hover:text-jcb-400">
                  Our Esteemed Clients
                </a>
              </li>
              <li>
                <a href="#process" className="transition hover:text-jcb-400">
                  How Booking Works
                </a>
              </li>
              <li>
                <a href="#booking" className="transition hover:text-jcb-400">
                  Request Estimate
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-jcb-400" />
                <a href={`tel:+${businessConfig.phoneRaw}`} className="transition hover:text-jcb-400">
                  {businessConfig.phoneDisplay}
                </a>
              </li>
              {businessConfig.secondaryPhoneDisplay && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-jcb-400" />
                  <a
                    href={`tel:+${businessConfig.secondaryPhoneRaw}`}
                    className="transition hover:text-jcb-400"
                  >
                    {businessConfig.secondaryPhoneDisplay}
                  </a>
                </li>
              )}
              {businessConfig.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-jcb-400" />
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="break-all transition hover:text-jcb-400"
                  >
                    {businessConfig.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-jcb-400" />
                <span>
                  {businessConfig.officeAddress} ({businessConfig.serviceArea})
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {businessConfig.businessName}. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">
            {businessConfig.closingSlogan} &bull; JCB &bull; Hywa &bull; Excavator &bull; Earth Moving
          </p>
        </div>
      </div>
    </footer>
  );
}
