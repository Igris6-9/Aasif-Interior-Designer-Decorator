'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  sizeClass: string; // Tailored classes for asymmetric masonry grids
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'residential', 'commercial', 'kitchens', 'ceilings'];

  const projects: Project[] = [
    {
      id: 1,
      title: "The Obsidian Living Room",
      category: "residential",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-8 aspect-[16/10]"
    },
    {
      id: 2,
      title: "Premium Gold-Accented Kitchen",
      category: "kitchens",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-4 aspect-square"
    },
    {
      id: 3,
      title: "Architectural False Ceiling Cove",
      category: "ceilings",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-4 aspect-[3/4]"
    },
    {
      id: 4,
      title: "Luxe Corporate Workspace",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-8 aspect-[16/10]"
    },
    {
      id: 5,
      title: "Shree Ram Plaza Office",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-6 aspect-square"
    },
    {
      id: 6,
      title: "Opulent Master Suite Bed Chamber",
      category: "residential",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
      sizeClass: "md:col-span-6 aspect-square"
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-luxury-slate overflow-hidden">
      {/* Blueprint background grid lines */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.02] last:border-r-0"></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-extreme text-luxury-accent font-semibold mb-4 block">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
              Selected Creations
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center gap-4 border-b border-white/5 pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-sans text-[10px] uppercase tracking-superwide font-bold py-2 transition-all relative ${
                  filter === cat 
                    ? 'text-luxury-accent after:content-[""] after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-luxury-accent' 
                    : 'text-white/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className={`relative overflow-hidden border border-white/5 group ${proj.sizeClass}`}
              >
                {/* Visual Wipe & Scaling Entrance */}
                <div className="w-full h-full relative overflow-hidden">
                  <motion.div
                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                    style={{ backgroundImage: `url('${proj.image}')` }}
                  />
                  {/* Subtle Blueprint gold border grid frame */}
                  <div className="absolute inset-4 border border-luxury-accent/0 group-hover:border-luxury-accent/20 transition-all duration-700 pointer-events-none"></div>
                  
                  {/* Dark gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/90 via-luxury-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8" />
                  
                  {/* Overlaid Title and Info */}
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10">
                    <span className="font-sans text-[8px] uppercase tracking-extreme text-luxury-accent font-semibold mb-2 block">
                      {proj.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                      {proj.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
