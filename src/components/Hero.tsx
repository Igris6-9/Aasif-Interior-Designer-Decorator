'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  // Stagger variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }, // Ultra-smooth easeOutExpo
    },
  };

  return (
    <section className="relative min-h-screen bg-luxury-dark overflow-hidden flex items-center pt-20">
      {/* Background Blueprint Grid Lines Overlay */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.03] last:border-r-0"></div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-1/3 h-[1px] bg-white/[0.03] z-0"></div>
      <div className="absolute inset-x-0 top-2/3 h-[1px] bg-white/[0.03] z-0"></div>

      {/* Luxury Gradient Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-luxury-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-luxury-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Hero Layout Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        
        {/* Left Side: Staggered Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Subtle Accent Tag */}
          <motion.div variants={itemVariants} className="flex items-center space-x-3 mb-6">
            <span className="h-[1px] w-8 bg-luxury-accent"></span>
            <span className="font-sans text-[10px] uppercase tracking-extreme text-luxury-accent font-semibold">
              ESTD. 2008 | MEERUT
            </span>
          </motion.div>

          {/* Luxury Serif Heading */}
          <motion.h1 
            variants={itemVariants} 
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wide leading-[1.1] mb-6"
          >
            Sculpting <br />
            <span className="font-serif italic font-normal text-luxury-accent text-glow">
              Luxury Spaces
            </span> <br />
            With Purpose.
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants} 
            className="font-sans text-white/60 text-sm sm:text-base tracking-wide max-w-lg mb-10 leading-relaxed"
          >
            Aasif Interior Designer & Decorator crafts high-end residential, space-optimized modular kitchens, and premium commercial showroom environments across Uttar Pradesh. We define architectural elegance.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-luxury-accent text-luxury-dark font-sans text-xs uppercase tracking-superwide font-bold hover:bg-white hover:text-luxury-dark transition-all duration-500 flex items-center justify-center space-x-2"
            >
              <span>Get A Quote</span>
              <ArrowRight size={14} />
            </a>
            
            <a
              href="#portfolio"
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-sans text-xs uppercase tracking-superwide font-bold hover:border-luxury-accent hover:text-luxury-accent transition-all duration-500 text-center"
            >
              Explore Projects
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Cinematic Image Grid */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="lg:col-span-6 grid grid-cols-12 gap-4 relative"
        >
          {/* Main Visual */}
          <div className="col-span-12 relative overflow-hidden aspect-[4/3] border border-white/10 group">
            <motion.div
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: 'easeOut' }}
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80')`
              }}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/40 to-transparent"></div>
          </div>

          {/* Floaters - Tiny overlapping images showing space details */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: -10 }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 4, ease: "easeInOut" }}
            className="absolute bottom-[-15%] right-[-5%] w-[45%] aspect-square border border-white/15 shadow-2xl hidden md:block overflow-hidden"
          >
            <div
              className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-[2s]"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80')`
              }}
            />
          </motion.div>

          <motion.div
            initial={{ y: -15 }}
            animate={{ y: 15 }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.5, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-5%] w-[35%] aspect-[3/4] border border-white/15 shadow-2xl hidden md:block overflow-hidden"
          >
            <div
              className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-[2s]"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80')`
              }}
            />
          </motion.div>
        </motion.div>

      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-10">
        <span className="font-sans text-[8px] uppercase tracking-extreme text-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} className="text-luxury-accent/60" />
        </motion.div>
      </div>
    </section>
  );
}
