'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'glassmorphism py-4 shadow-2xl' 
            : 'bg-transparent py-6 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Minimalist Premium Logo */}
          <a href="#" className="flex flex-col items-start group">
            <span className="font-serif text-2xl font-bold tracking-widest text-white group-hover:text-luxury-accent transition-colors duration-300">
              A A S I F
            </span>
            <span className="text-[9px] uppercase tracking-extreme text-luxury-accent group-hover:text-white transition-colors duration-300">
              INTERIOR & DECOR
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-10">
            {['Services', 'About', 'Portfolio', 'Testimonials', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-sans text-xs uppercase tracking-superwide text-white/80 hover:text-luxury-accent transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[1px] after:bg-luxury-accent hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Book Consultation CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+919897233890"
              className="text-white/80 hover:text-luxury-accent transition-colors duration-300 flex items-center space-x-2 text-xs uppercase tracking-wider"
            >
              <Phone size={12} className="text-luxury-accent" />
              <span>+91-9897233890</span>
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-transparent border border-luxury-accent/30 text-white font-sans text-xs uppercase tracking-superwide rounded-none hover:bg-luxury-accent hover:text-luxury-dark hover:border-luxury-accent transition-all duration-500 ease-in-out relative overflow-hidden group"
            >
              <span className="relative z-10">Book Consultation</span>
              <span className="absolute top-0 left-[-100%] w-full h-full bg-luxury-accent transition-all duration-500 ease-in-out group-hover:left-0 z-0"></span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/90 hover:text-luxury-accent transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-luxury-dark/98 z-40 md:hidden pt-28 px-8 flex flex-col space-y-8"
          >
            {['Services', 'About', 'Portfolio', 'Testimonials', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl font-light tracking-wide text-white hover:text-luxury-accent transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <div className="h-[1px] bg-white/5 my-4"></div>
            <div className="flex flex-col space-y-6">
              <a
                href="tel:+919897233890"
                className="text-white hover:text-luxury-accent transition-colors duration-300 flex items-center space-x-3"
              >
                <Phone size={16} className="text-luxury-accent" />
                <span className="font-sans text-sm tracking-wider">+91 98972 33890</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-4 bg-luxury-accent text-luxury-dark font-sans text-xs uppercase tracking-superwide font-semibold group flex items-center justify-center space-x-2"
              >
                <span>Book Consultation</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
