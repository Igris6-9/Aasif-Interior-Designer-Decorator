'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, Flame, LayoutGrid, Hammer } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bgImage: string;
}

export default function Services() {
  const services: Service[] = [
    {
      icon: <Home className="text-luxury-accent" size={24} />,
      title: "Residential Design",
      desc: "Creating high-end, customized living rooms, master bedrooms, and dining spaces tailored to reflect your individual taste and lifestyle.",
      bgImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Briefcase className="text-luxury-accent" size={24} />,
      title: "Commercial Showrooms",
      desc: "Translating brand identities into gorgeous physical environments, maximizing customer traffic flow and premium visual merchandizing.",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Flame className="text-luxury-accent" size={24} />,
      title: "Modular Kitchens",
      desc: "Sleek, ergonomic, and fully optimized modular kitchens featuring premium fittings, custom slide-outs, and durable luxury materials.",
      bgImage: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <LayoutGrid className="text-luxury-accent" size={24} />,
      title: "Workspace Optimization",
      desc: "High-productivity home office and office layouts balancing smart acoustics, premium storage, and elegant minimal structures.",
      bgImage: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80"
    },
    {
      icon: <Hammer className="text-luxury-accent" size={24} />,
      title: "PVC & False Ceilings",
      desc: "Sleek decorative false ceilings and custom lighting coves utilizing high-grade PVC, gypsum boards, and ambient LED configurations.",
      bgImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="services" className="relative py-24 md:py-32 bg-luxury-dark overflow-hidden">
      {/* Structural blueprint lines */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.02] last:border-r-0"></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="font-sans text-[10px] uppercase tracking-extreme text-luxury-accent font-semibold mb-4">
            OUR SPECIALTIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide mb-6">
            Core Architecture Services
          </h2>
          <div className="h-[1px] w-12 bg-luxury-accent"></div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((svc, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative overflow-hidden aspect-[4/5] bg-luxury-slate border border-white/5 flex flex-col justify-end p-8 transition-all duration-500 hover:border-luxury-accent/30"
            >
              {/* Background image underlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-[1.5s] ease-out z-0"
                style={{ backgroundImage: `url('${svc.bgImage}')` }}
              />
              {/* Luxury dark color overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/90 to-transparent z-10" />

              {/* Service content */}
              <div className="relative z-20 flex flex-col items-start">
                {/* Icon Wrapper */}
                <div className="p-3 bg-white/[0.03] border border-white/10 rounded-none mb-6 group-hover:border-luxury-accent/40 transition-colors duration-300">
                  {svc.icon}
                </div>
                
                {/* Serif Title */}
                <h3 className="font-serif text-2xl font-bold text-white tracking-wide mb-3 group-hover:text-luxury-accent transition-colors duration-300">
                  {svc.title}
                </h3>
                
                {/* Description */}
                <p className="font-sans text-xs text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {svc.desc}
                </p>

                {/* Micro gold border at the bottom */}
                <div className="w-0 h-[2px] bg-luxury-accent mt-6 group-hover:w-full transition-all duration-500 ease-in-out"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
