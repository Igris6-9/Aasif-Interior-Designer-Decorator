'use client';

import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-luxury-dark text-white relative">
      {/* Absolute Thin Blueprint Divider Overlay lines */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.015] last:border-r-0"></div>
        ))}
      </div>

      {/* Global Luxury Components */}
      <Header />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Testimonials />
      <Footer />
    </main>
  );
}
