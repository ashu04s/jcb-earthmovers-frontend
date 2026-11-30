import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

export default function FloatingActions() {
  const whatsappUrl = `https://wa.me/${businessConfig.whatsappRaw}?text=${encodeURIComponent(
    'Namaste! Mujhe JCB booking ke baare mein baat karni hai.'
  )}`;

  return (
    <>
      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-asphalt-950/95 p-2.5 backdrop-blur-lg md:hidden">
        <a
          href={`tel:+${businessConfig.phoneRaw}`}
          className="mr-1.5 inline-flex items-center justify-center gap-2 rounded-xl bg-jcb-400 py-3 text-sm font-bold text-asphalt-950"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1.5 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-asphalt-950"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-asphalt-950 shadow-xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400 md:inline-flex"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </>
  );
}
