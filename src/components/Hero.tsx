"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-[var(--background)]">
      {/* Sleek Minimal Geometric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/5 blur-3xl opacity-50 dark:opacity-20" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-[var(--accent)]/10 to-transparent blur-3xl opacity-50 dark:opacity-20" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
          style={{ 
            backgroundImage: "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] text-sm font-medium text-[var(--foreground)] mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              Trusted by 50+ agencies and consultants
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[var(--heading-color)] tracking-tight mb-6">
              From 50+ leads to 10 qualified deals per month. <span className="text-[var(--primary)]">Automatically.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[var(--foreground)] mb-10 max-w-2xl mx-auto">
              Get 10 hours/week back to focus on growth. We build custom automation systems that handle the busywork, so you don't have to.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="#contact"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-lg text-white bg-gradient-to-r from-[var(--primary)] to-blue-500 hover:to-[var(--accent)] transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Schedule your free 15-min strategy call
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 pt-10 border-t border-[var(--border-color)]"
          >
            <p className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-8 flex items-center justify-center gap-2">
              <ShieldCheck size={16} className="text-[var(--accent)]" /> 
              Trusted Partners
            </p>
            
            {/* Mock Client Logos */}
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 text-xl font-bold font-serif text-[var(--heading-color)]">
                <div className="w-8 h-8 bg-[var(--foreground)] rounded-md flex items-center justify-center text-white">T</div>
                TechCorp
              </div>
              <div className="flex items-center gap-2 text-xl font-bold tracking-tighter text-[var(--heading-color)]">
                <div className="w-8 h-8 rounded-full border-4 border-[var(--primary)]"></div>
                SaaSLabs
              </div>
              <div className="flex items-center gap-2 text-xl font-black italic text-[var(--heading-color)]">
                Growth<span className="text-[var(--accent)]">Co.</span>
              </div>
              <div className="flex items-center gap-2 text-xl font-semibold uppercase tracking-widest text-[var(--heading-color)]">
                <div className="grid grid-cols-2 gap-1 w-6 h-6">
                  <div className="bg-[var(--foreground)]"></div>
                  <div className="bg-[var(--foreground)]"></div>
                  <div className="bg-[var(--foreground)]"></div>
                  <div className="bg-[var(--primary)]"></div>
                </div>
                Nexus
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
