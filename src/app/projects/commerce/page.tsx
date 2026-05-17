"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ArrowLeft, ArrowDown } from "lucide-react";
import Link from "next/link";

const GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function CommerceProjectPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative bg-background min-h-screen text-white/90 selection:bg-accent-teal/30">
      <Navbar />
      
      {/* ── HERO SECTION ── */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
         <motion.div 
           style={{ opacity: heroOpacity, scale: heroScale }}
           className="absolute inset-0 z-0"
         >
            <Image 
              src="/images/use-cases/commerce-biz.png" 
              alt="Enterprise Global Commerce" 
              fill 
              className="object-cover opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
         </motion.div>

         <div className="relative z-10 w-full max-w-[1600px] px-6 md:px-12 lg:px-20">
            <Link href="/#scenarios" className="group flex items-center gap-4 text-vintage-gold/60 hover:text-vintage-gold transition-colors mb-12">
               <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
               <span className="font-mono text-[10px] uppercase tracking-[0.4em]">Back to Scenarios</span>
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
               <span className="text-vintage-gold font-sans text-xs uppercase tracking-[0.6em] mb-4 block">Case Study // 01</span>
               <h1 className="font-serif text-[clamp(4rem,8vw,10rem)] leading-[0.85] tracking-tighter text-vintage-bone mb-8">
                  Enterprise <br />
                  <span className="italic text-vintage-bone/50">Global Commerce.</span>
               </h1>
               <p className="font-sans text-xl md:text-2xl text-text-muted/80 max-w-2xl leading-relaxed">
                  Architecting resilient, high-volume checkout ecosystems for global scale, ensuring 99.9% conversion efficiency across all regions.
               </p>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 text-vintage-gold/40 flex flex-col items-center gap-4"
            >
               <span className="font-mono text-[8px] uppercase tracking-[0.4em]">Scroll to Explore</span>
               <ArrowDown size={16} />
            </motion.div>
         </div>
      </section>

      {/* ── THE CHALLENGE ── */}
      <section className="relative py-32 md:py-48 bg-background overflow-hidden">
         <div
            className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none"
            style={{ backgroundImage: GRAIN_BG, backgroundSize: "128px 128px" }}
         />
         
         <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
            <div className="lg:col-span-5">
               <h2 className="font-serif text-4xl md:text-5xl text-vintage-bone tracking-tighter mb-8">
                  The <span className="italic text-vintage-bone/50">Challenge</span>
               </h2>
               <div className="flex flex-col gap-8">
                  <p className="font-sans text-lg text-text-muted leading-relaxed">
                     Global retail giants face a singular, massive bottleneck: fragmentation. When a brand operates across 40+ countries, maintaining a unified, high-performance checkout experience becomes an architectural nightmare.
                  </p>
                  <p className="font-sans text-lg text-text-muted leading-relaxed">
                     Our objective was to build a singular "Commerce Engine" that could handle peak traffic surges—like Black Friday—without a single millisecond of latency degradation.
                  </p>
               </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-end">
               <div className="grid grid-cols-2 gap-8 border-t border-surface/20 pt-12">
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-vintage-gold uppercase tracking-widest">Client</span>
                     <span className="font-serif text-xl text-vintage-bone">Luxe Global Holdings</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-vintage-gold uppercase tracking-widest">Timeline</span>
                     <span className="font-serif text-xl text-vintage-bone">18 Weeks</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-vintage-gold uppercase tracking-widest">Goal</span>
                     <span className="font-serif text-xl text-vintage-bone">99.9% Uptime</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <span className="font-mono text-[9px] text-vintage-gold uppercase tracking-widest">Platform</span>
                     <span className="font-serif text-xl text-vintage-bone">Custom Headless</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ── THE PROCESS ── */}
      <SectionDivider label="Architectural Process" />
      
      <section className="relative py-32 md:py-48 bg-background flex flex-col gap-32">
         {/* Step 01: Mapping */}
         <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6">
               <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-vintage-gold mb-4 block">01 // Flux Control</span>
               <h3 className="font-serif text-4xl md:text-5xl text-vintage-bone mb-8 tracking-tighter">Mapping the <br/><span className="italic text-vintage-bone/50">Global Flux</span></h3>
               <p className="font-sans text-lg text-text-muted leading-relaxed max-w-xl">
                  We engineered a decentralized data synchronization layer that ensures inventory levels and pricing are consistent across every edge node in real-time, regardless of geographic distance.
               </p>
            </div>
            <div className="lg:col-span-6 relative aspect-video bg-surface/5 border border-surface/20 overflow-hidden">
               <Image 
                 src="/images/use-cases/commerce-process.png" 
                 alt="Commerce Process Visualization" 
                 fill 
                 className="object-cover opacity-80"
               />
            </div>
         </div>

         {/* Step 02: Optimization */}
         <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 relative aspect-video bg-surface/5 border border-surface/20 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-64 h-64 rounded-full border border-vintage-gold/10 animate-pulse" />
                   <div className="absolute w-px h-full bg-gradient-to-b from-transparent via-vintage-gold/10 to-transparent" />
                   <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-vintage-gold/10 to-transparent" />
                </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-12">
               <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-vintage-gold mb-4 block">02 // Conversion Logic</span>
               <h3 className="font-serif text-4xl md:text-5xl text-vintage-bone mb-8 tracking-tighter">The Frictionless <br/><span className="italic text-vintage-bone/50">Checkout Engine</span></h3>
               <p className="font-sans text-lg text-text-muted leading-relaxed max-w-xl">
                  By utilizing advanced predictive caching and pre-fetching of user sessions, we reduced the average time-to-checkout by 42%, directly impacting the client's bottom line.
               </p>
            </div>
         </div>
      </section>

      {/* ── RESULTS ── */}
      <SectionDivider label="Final Delivery" />

      <section className="relative py-32 md:py-48 bg-background text-center">
         <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1.5 }}
               className="mb-24"
            >
               <h2 className="font-serif text-6xl md:text-8xl lg:text-9xl text-vintage-bone tracking-tighter mb-12">
                  Outcome<span className="text-vintage-gold">.</span>
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="flex flex-col items-center gap-4">
                     <span className="text-4xl font-serif text-vintage-gold">+142%</span>
                     <span className="font-mono text-[9px] uppercase tracking-widest opacity-40">Revenue Growth</span>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                     <span className="text-4xl font-serif text-vintage-gold">99.99%</span>
                     <span className="font-mono text-[9px] uppercase tracking-widest opacity-40">System Availability</span>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                     <span className="text-4xl font-serif text-vintage-gold">&lt; 100ms</span>
                     <span className="font-mono text-[9px] uppercase tracking-widest opacity-40">Edge Latency</span>
                  </div>
               </div>
            </motion.div>

            <Link 
               href="/#contact"
               className="inline-flex flex-col items-center gap-6 group"
            >
               <span className="font-mono text-[10px] uppercase tracking-[0.6em] text-vintage-gold/60 group-hover:text-vintage-gold transition-colors">Scale Your Enterprise</span>
               <div className="w-24 h-24 rounded-full border border-vintage-gold/20 flex items-center justify-center group-hover:bg-vintage-gold/5 transition-all">
                  <ArrowDown size={32} className="-rotate-90 group-hover:translate-x-1 transition-transform" />
               </div>
            </Link>
         </div>
      </section>

      <Footer />
    </div>
  );
}
