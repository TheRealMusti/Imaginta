"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Layout, Shield, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ClientPortalsBlog() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#EDEDEB] font-sans selection:bg-[#2563EB]/30">
      
      {/* ── Navigation Bridge ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/#scenarios" 
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-6 py-3 rounded-full w-fit hover:border-[#2563EB] transition-all duration-500 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Back to Gallery</span>
        </Link>
      </nav>

      {/* ── Article Header ── */}
      <header className="relative w-full pt-40 pb-20 px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center gap-8"
        >
          <div className="flex items-center gap-4">
            <span className="px-4 py-1.5 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/5 text-[#2563EB] font-mono text-[10px] uppercase tracking-widest font-bold">
              Silent Operations
            </span>
            <span className="text-white/20 font-mono text-[10px] tracking-widest">MAY 2026</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-8xl tracking-tighter leading-none max-w-5xl">
            The Luxury of <br className="hidden md:inline" />
            <span className="italic text-white/30">Frictionless</span> Delivery.
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-3xl leading-relaxed font-light">
            How modern B2B consultancies, agencies, and high-ticket service companies are using secure, custom portals to eliminate status meetings and secure 80%+ client retention.
          </p>
        </motion.div>
      </header>

      {/* ── Featured Visual ── */}
      <section className="relative w-full px-6 md:px-12 lg:px-20 mb-32 max-w-[1400px] mx-auto">
        <div className="relative aspect-[21/9] rounded-sm overflow-hidden border border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <Image 
            src="/images/use-cases/delivery-portal.png"
            alt="Custom B2B Client Operations Portal"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-60" />
        </div>
      </section>

      {/* ── Editorial Content ── */}
      <section className="relative px-6 md:px-12 lg:px-20 max-w-[900px] mx-auto mb-32">
        <div className="flex flex-col gap-12 text-lg text-white/70 leading-[1.8] font-light">
          <p className="text-2xl text-white font-serif italic font-light leading-relaxed">
            "High-value B2B partners don't want to crawl through messy email threads or search Slack workspaces for assets. They demand a clean, static, secure room that showcases exactly where their capital is converting."
          </p>

          <p>
            In premium professional relationships, communication friction is a subtle killer. The moment a client has to message you asking "where is this asset?" or "what is the status of this milestone?", your perceived authority declines.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-12">
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01] rounded-2xl">
              <Layout className="text-[#2563EB]" size={32} />
              <h4 className="font-serif text-2xl text-white font-light">Absolute Visibility</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Your deliverables, metrics, and project phases mapped in a unified, beautifully stylized interface. No guessing, no manual reporting.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01] rounded-2xl">
              <Shield className="text-[#2563EB]" size={32} />
              <h4 className="font-serif text-2xl text-white font-light">Secure Custody</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                Encrypted single-source asset locks that keep your high-ticket deliverables protected and cataloged chronologically.
              </p>
            </div>
          </div>

          <h3 className="font-serif text-4xl text-white tracking-tight mt-8 font-light">Frictionless Over Communication.</h3>
          <p>
            Traditional agencies overcompensate for messy operations by scheduling endless status meetings. Highly leveraged enterprises want the exact opposite: **asynchronous peace**. A bespoke B2B client portal serves as a silent, always-accurate project manager that establishes ultimate operating confidence.
          </p>

          <div className="flex items-center gap-8 p-10 border-l-2 border-[#2563EB] bg-[#2563EB]/5 my-12 rounded-r-2xl">
             <FileText className="text-[#2563EB] shrink-0" size={40} />
             <div className="flex flex-col gap-2">
               <span className="font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-bold">The Retention Result</span>
               <p className="text-white text-xl leading-snug font-serif font-light italic">
                 Businesses employing bespoke, static collaboration channels report an 80%+ client retention rate and instant retainer expansions within the first fiscal quarter.
               </p>
             </div>
          </div>

          <p>
            The future of B2B delivery is not about adding more meetings—it is about designing better platforms. Quiet, robust systems that elevate client status and secure your operational leverage.
          </p>
        </div>
      </section>

      {/* ── Solution CTA ── */}
      <section className="relative py-32 px-6 border-t border-white/[0.05]">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12 text-center">
           <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#2563EB] font-bold">Solution Showcase</span>
              <h2 className="font-serif text-5xl md:text-7xl text-white tracking-tighter font-light">
                Ready to <span className="italic text-white/30">Automate</span> Your Delivery?
              </h2>
           </div>
           
           <Link 
            href="/#contact"
            className="group flex items-center gap-6 px-12 py-6 bg-[#2563EB] text-white font-mono text-[11px] uppercase tracking-[0.4em] font-black hover:bg-[#8A10E6] transition-all duration-500 shadow-[0_0_40px_rgba(37,99,235,0.4)] rounded-full"
           >
             Start Your Transformation
             <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </section>

      {/* ── Footer Link ── */}
      <footer className="py-20 text-center border-t border-white/[0.03]">
        <Link href="/#scenarios" className="text-white/20 hover:text-[#2563EB] transition-colors font-mono text-[10px] uppercase tracking-widest">
          View Other Case Studies
        </Link>
      </footer>

    </main>
  );
}
