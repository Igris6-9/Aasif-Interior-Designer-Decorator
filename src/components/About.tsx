'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-luxury-slate overflow-hidden">
      {/* Blueprint background grid lines */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.02] last:border-r-0"></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image with Custom Frame and Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="lg:col-span-6 relative aspect-[3/4] md:aspect-square overflow-hidden border border-white/10"
          >
            {/* Visual Reveal Overlay */}
            <motion.div
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80')`
              }}
            />
            {/* Elegant Blueprint Overlay Frame */}
            <div className="absolute inset-4 border border-luxury-accent/20 pointer-events-none"></div>
            
            {/* Architectural Stats Floater */}
            <div className="absolute bottom-8 left-8 bg-luxury-dark/95 border border-luxury-accent/25 p-6 backdrop-blur-md">
              <span className="block font-serif text-3xl font-bold text-luxury-accent">18+</span>
              <span className="block font-sans text-[8px] uppercase tracking-extreme text-white/50 mt-1">
                Years of Excellence
              </span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Structured Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="font-sans text-[10px] uppercase tracking-extreme text-luxury-accent font-semibold mb-4">
              PHILOSOPHY & VISION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide leading-tight mb-8">
              Bespoke Spaces <br />
              Tailored For Modern living.
            </h2>
            <div className="h-[1px] w-16 bg-luxury-accent mb-8"></div>
            
            <p className="font-sans text-white/60 text-sm leading-relaxed mb-6">
              Established in 2008, Aasif Interior Designer & Decorator has spent nearly two decades defining high-end interior solutions in Meerut, UP. We believe that a space should not just look spectacular; it must perform seamlessly.
            </p>
            
            <p className="font-sans text-white/60 text-sm leading-relaxed mb-8">
              Under our premium design philosophy, we balance rich visual aesthetics with functional optimization. From space-planning residential layouts and custom furniture fabrication to heavy-traffic commercial showrooms and bespoke modular kitchens, our meticulous grids and gold accenting ensure each project represents structural art.
            </p>

            {/* Structured Info Sub-Grid */}
            <div className="grid grid-cols-2 gap-8 w-full border-t border-white/5 pt-8">
              <div>
                <span className="font-serif text-lg text-white font-medium block mb-2">Our Mission</span>
                <p className="font-sans text-xs text-white/40 leading-relaxed">
                  To craft luxurious, highly functional residential and commercial spaces utilizing strict architectural guidelines, space optimization, and premium styling.
                </p>
              </div>
              <div>
                <span className="font-serif text-lg text-white font-medium block mb-2">Our Quality</span>
                <p className="font-sans text-xs text-white/40 leading-relaxed">
                  Every modular kitchen, false ceiling, and bespoke cabinet is built using certified, luxury-grade materials to ensure high durability and absolute elegance.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
