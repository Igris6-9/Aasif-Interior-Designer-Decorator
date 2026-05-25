'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface Review {
  name: string;
  role: string;
  project: string;
  comment: string;
  rating: number;
}

export default function Testimonials() {
  const reviews: Review[] = [
    {
      name: "Rohan Varma",
      role: "Homeowner",
      project: "Residential Villa Interior",
      comment: "Aasif Interior Designer completely transformed our Shastri Nagar residence. The space planning in the living room is brilliant, and the custom modular kitchen is a masterclass in modern layout optimization. Incredible craftsmanship!",
      rating: 5
    },
    {
      name: "Meenakshi Tyagi",
      role: "Showroom Owner",
      project: "Fashion Boutique Interior",
      comment: "We hired Aasif's team for our retail showroom in Shri Ram Plaza. The visual presentation, gold divider grids, and lighting setups have increased our footfall significantly. Professional since day one.",
      rating: 5
    },
    {
      name: "Dr. Alok Sharma",
      role: "Clinic Director",
      project: "Luxury Dental Lounge",
      comment: "Absolute perfectionists! The workspace optimization, false ceiling LED cove alignments, and durable PVC panels look outstanding. They finished right on schedule and understood our high-end branding.",
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-luxury-dark overflow-hidden">
      {/* Blueprint Grid background */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.02] last:border-r-0"></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="font-sans text-[10px] uppercase tracking-extreme text-luxury-accent font-semibold mb-4">
            CLIENT CORRESPONDENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide mb-6">
            Patron Testimonials
          </h2>
          <div className="h-[1px] w-12 bg-luxury-accent"></div>
        </div>

        {/* Minimalist Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group bg-luxury-slate border border-white/5 p-8 relative flex flex-col justify-between hover:border-luxury-accent/30 transition-colors duration-500 rounded-none"
            >
              <div>
                {/* Quote Icon */}
                <div className="mb-6 flex justify-between items-center">
                  <Quote size={20} className="text-luxury-accent/40 group-hover:text-luxury-accent transition-colors duration-300" />
                  
                  {/* Luxury Star Rating */}
                  <div className="flex space-x-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <span key={i} className="text-[10px] text-luxury-accent">★</span>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <p className="font-sans text-xs text-white/60 leading-relaxed mb-8 group-hover:text-white/80 transition-colors duration-300 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* User Bio Details */}
              <div className="border-t border-white/5 pt-6 flex flex-col">
                <span className="font-serif text-lg font-bold text-white tracking-wide">
                  {rev.name}
                </span>
                <span className="font-sans text-[9px] uppercase tracking-superwide text-luxury-accent mt-1">
                  {rev.role} — {rev.project}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
