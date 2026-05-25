'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, MapPin, Mail, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [btnText, setBtnText] = useState('Request Consultation');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setBtnText('Submitting Consultation Details...');

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    
    // In Next.js, Web3Forms public key is safely loaded from public environment variables
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '8eaee391-1aec-4bf8-9046-f76be1a3696a');
    formData.append('subject', 'New Next.js Luxury Interior Consultation Request');

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      });
      
      const res = await response.json();
      if (response.status === 200) {
        setStatus('success');
        setBtnText('Details Sent Successfully!');
        formEl.reset();
        alert('Thank you! Your custom luxury interior design consultation request has been logged. Our design team will call you within 24 hours.');
      } else {
        console.error(res);
        setStatus('error');
        setBtnText('Error Sending. Try Again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setBtnText('Connection Failure. Try Again.');
    }
  };

  return (
    <footer id="contact" className="relative bg-luxury-dark border-t border-white/5 pt-24 pb-12 overflow-hidden">
      {/* Blueprint Grid background */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-full border-r border-white/[0.01] last:border-r-0"></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Contact Form & Details Section (Integrated) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Left Block: Corporate Info */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between">
            <div>
              <a href="#" className="flex flex-col items-start mb-6 group">
                <span className="font-serif text-3xl font-bold tracking-widest text-white group-hover:text-luxury-accent transition-colors duration-300">
                  A A S I F
                </span>
                <span className="text-[10px] uppercase tracking-extreme text-luxury-accent group-hover:text-white transition-colors duration-300">
                  INTERIOR & DECOR
                </span>
              </a>
              <p className="font-sans text-xs text-white/50 leading-relaxed max-w-sm mb-10">
                Transforming residential architectural spaces and high-traffic commercial environments across Meerut, Uttar Pradesh, with bespoke luxury finishes since 2008.
              </p>
            </div>

            {/* Direct Contact Info */}
            <div className="flex flex-col space-y-4 w-full border-t border-white/5 pt-8">
              <a 
                href="tel:+919897233890" 
                className="flex items-center space-x-3 text-white/70 hover:text-luxury-accent transition-colors duration-300 text-xs"
              >
                <Phone size={14} className="text-luxury-accent" />
                <span>+91-9897233890</span>
              </a>
              
              <a 
                href="mailto:info@aasifinterior.com" 
                className="flex items-center space-x-3 text-white/70 hover:text-luxury-accent transition-colors duration-300 text-xs"
              >
                <Mail size={14} className="text-luxury-accent" />
                <span>info@aasifinterior.com</span>
              </a>

              <div className="flex items-start space-x-3 text-white/70 text-xs leading-relaxed">
                <MapPin size={14} className="text-luxury-accent flex-shrink-0 mt-0.5" />
                <span>
                  202, 2nd Floor, Shri Ram Plaza, Kuti Chauraha,<br />
                  Near PVS Mall, I Block, Shastri Nagar,<br />
                  Meerut, Uttar Pradesh – 250002
                </span>
              </div>

              <div className="flex items-center space-x-3 text-white/50 text-[10px] tracking-wider uppercase">
                <Clock size={12} className="text-luxury-accent" />
                <span>Mon – Sat: 11:00 AM – 7:00 PM</span>
              </div>
            </div>
          </div>

          {/* Right Block: Instant Mini Contact/Quote Form */}
          <div className="lg:col-span-7 bg-luxury-slate border border-white/5 p-8 md:p-10 relative">
            <span className="font-sans text-[8px] uppercase tracking-extreme text-luxury-accent font-semibold block mb-2">
              ACQUISITIONS & QUOTES
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white tracking-wide mb-6">
              Initiate A Project
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full bg-luxury-dark border border-white/10 px-4 py-3 font-sans text-xs text-white focus:border-luxury-accent focus:outline-none transition-colors duration-300"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full bg-luxury-dark border border-white/10 px-4 py-3 font-sans text-xs text-white focus:border-luxury-accent focus:outline-none transition-colors duration-300"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="w-full bg-luxury-dark border border-white/10 px-4 py-3 font-sans text-xs text-white focus:border-luxury-accent focus:outline-none transition-colors duration-300"
                  required
                />
                <select name="service" className="w-full bg-luxury-dark border border-white/10 px-4 py-3 font-sans text-xs text-white/50 focus:border-luxury-accent focus:outline-none transition-colors duration-300" required>
                  <option value="">Select Service Type</option>
                  <option value="Residential Interiors">Residential Interiors</option>
                  <option value="Commercial Showrooms">Commercial Showrooms</option>
                  <option value="Modular Kitchens">Modular Kitchens</option>
                  <option value="False Ceilings">False Ceilings</option>
                </select>
              </div>
              
              <textarea
                name="message"
                placeholder="Share your architectural design details..."
                rows={4}
                className="w-full bg-luxury-dark border border-white/10 px-4 py-3 font-sans text-xs text-white focus:border-luxury-accent focus:outline-none transition-colors duration-300"
                required
              />

              <button
                type="submit"
                disabled={status === 'submitting'}
                className={`w-full py-4 font-sans text-xs uppercase tracking-superwide font-bold transition-all duration-500 flex items-center justify-center space-x-2 ${
                  status === 'success' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-luxury-accent text-luxury-dark hover:bg-white'
                }`}
              >
                <span>{btnText}</span>
                <Send size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* Lower Row: Links, Newsletter, Copyright */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Newsletter Box */}
          <div className="flex flex-col items-start w-full md:w-auto">
            <span className="font-sans text-[8px] uppercase tracking-extreme text-white/40 mb-3">
              Subscribe to Architectural Design Journals
            </span>
            <div className="flex w-full md:w-80">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="flex-grow bg-luxury-slate border border-white/10 px-4 py-2 text-xs text-white focus:border-luxury-accent focus:outline-none"
              />
              <button className="px-4 bg-luxury-accent text-luxury-dark hover:bg-white transition-all duration-500">
                <Send size={12} />
              </button>
            </div>
          </div>

          {/* Socials & Copyright */}
          <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-auto">
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                className="p-2 bg-white/[0.03] border border-white/5 text-white/60 hover:text-luxury-accent hover:border-luxury-accent/30 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a 
                href="https://facebook.com" 
                className="p-2 bg-white/[0.03] border border-white/5 text-white/60 hover:text-luxury-accent hover:border-luxury-accent/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
            </div>
            
            <p className="font-sans text-[9px] uppercase tracking-widest text-white/30 text-center md:text-right">
              © {new Date().getFullYear()} Aasif Interior Designer & Decorator. All rights reserved. <br />
              <span className="text-[8px] text-white/20">Designed with modern visual grids.</span>
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}
