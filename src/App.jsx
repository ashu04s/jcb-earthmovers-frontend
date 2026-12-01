import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import FleetSection from './components/FleetSection';
import ClientsSection from './components/ClientsSection';
import ProcessSection from './components/ProcessSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  // Smooth eased scrolling for all in-page section links
  useEffect(() => {
    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      event.preventDefault();
      const navbarOffset = 80;
      const startY = window.scrollY;
      const targetY =
        hash === '#top'
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - navbarOffset;
      const distance = targetY - startY;
      const duration = Math.min(900, Math.max(450, Math.abs(distance) * 0.45));
      let startTime = null;

      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + distance * easeOutCubic(progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-asphalt-950 text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <FleetSection onSelectService={setSelectedService} />
        <ClientsSection />
        <ProcessSection />
        <BookingSection preselectedService={selectedService} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
