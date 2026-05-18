"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Zap, Target, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SOLUTION_SPECS = [
  {
    title: "Instant Qualification",
    description: "Every lead is automatically vetted against your ideal customer profile within seconds of submission.",
    icon: <Target className="text-[#2563EB]" size={20} />
  },
  {
    title: "Zero-Lag Scheduling",
    description: "Connect directly to your field crew's calendars. Leads can book estimates without a single phone call.",
    icon: <Zap className="text-[#2563EB]" size={20} />
  },
  {
    title: "CRM Synchronization",
    description: "Seamless data flow into your dispatch or CRM software. No more manual entry errors.",
    icon: <BarChart3 className="text-[#2563EB]" size={20} />
  }
];

export default function LeadCapturePage() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#EDEDEB] overflow-x-hidden">
      
      {/* ── Fixed Navigation Overlay ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/#scenarios" 
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-6 py-3 rounded-full w-fit hover:border-[#2563EB] transition-all duration-500"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Back to Registry</span>
        </Link>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/images/use-cases/lead-capture.png"
          alt="Lead Capture Visual"
          fill
          priority
          className="object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/40 via-[#09090B]/80 to-[#09090B]" />
        
        <div className="relative z-10 max-w-[1400px] w-full px-6 md:px-12 lg:px-20 text-center lg:text-left">
           <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           >
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#2563EB] font-bold">Solutions_v1.0</span>
              </div>
              <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.9] mb-8">
                Frictionless <br /> <span className="italic text-[#EDEDEB]/30">Lead Capture.</span>
              </h1>
              <p className="font-sans text-lg md:text-xl text-[#EDEDEB]/60 max-w-2xl leading-relaxed">
                Transforming the bottleneck of missed calls into a 24/7 revenue engine. 
                Automated qualification meets instant scheduling for the modern service business.
              </p>
           </motion.div>
        </div>
      </section>

      {/* ── The Architecture Grid ── */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Left Column: The Problem */}
          <div className="lg:col-span-5 flex flex-col gap-12">
            <div className="flex flex-col gap-6">
               <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-[#EDEDEB]">
                 The <span className="italic text-[#EDEDEB]/30">Friction</span> Problem.
               </h2>
               <p className="font-sans text-text-muted/80 leading-relaxed">
                 Traditional lead capture relies on human speed. If you miss the call or wait 10 minutes to email, 
                 the lead is already talking to your competitor. Manual quoting is the death of scale.
               </p>
            </div>
            
            <div className="flex flex-col gap-6 bg-white/[0.02] p-8 rounded-sm border border-white/[0.05]">
               <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#2563EB] font-black">Typical Bottlenecks:</h3>
               <ul className="flex flex-col gap-4">
                 {["Missed after-hours calls", "Incomplete contact data", "Manual quote scheduling", "Slow response latency"].map((item) => (
                   <li key={item} className="flex items-center gap-4 text-white/40 text-sm">
                     <div className="w-1 h-1 bg-white/20 rounded-full" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          {/* Right Column: The Solution */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SOLUTION_SPECS.map((spec, idx) => (
              <motion.div 
                key={spec.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group p-8 border border-white/[0.05] hover:border-[#2563EB]/30 transition-all duration-500 flex flex-col gap-6"
              >
                <div className="w-12 h-12 rounded-sm bg-white/[0.03] flex items-center justify-center group-hover:bg-[#2563EB]/10 transition-colors">
                  {spec.icon}
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="font-serif text-2xl text-[#EDEDEB]">{spec.title}</h4>
                  <p className="text-sm text-text-muted/60 leading-relaxed">
                    {spec.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Dynamic Result Card */}
            <div className="p-8 bg-[#2563EB] rounded-sm flex flex-col justify-between min-h-[300px]">
               <div className="flex flex-col gap-2">
                 <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/60 font-black">Performance_Benchmark</span>
                 <h4 className="font-serif text-5xl text-white italic tracking-tighter">94%</h4>
                 <p className="text-white/80 text-sm">Reduction in lead response latency across all integrated platforms.</p>
               </div>
               <ArrowRight size={32} className="text-white/40" />
            </div>
          </div>

        </div>
      </section>

      {/* ── Process Narrative ── */}
      <section className="relative py-24 bg-white/[0.01] border-y border-white/[0.03]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
           <div className="flex flex-col items-center text-center mb-20">
             <span className="font-mono text-[10px] uppercase tracking-[0.6em] text-[#2563EB] mb-4">Implementation_Flow</span>
             <h2 className="font-serif text-4xl md:text-6xl text-[#EDEDEB] tracking-tighter">
               How We <span className="italic text-[#EDEDEB]/30">Build It.</span>
             </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
              {/* Step 1 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">01</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">Intelligent Capture</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  We deploy custom web layers that capture intent, not just contact info. 
                  Conditional logic vets the budget and scope instantly.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">02</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">Direct Calendar Bridge</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  The system checks your team's real-time availability and offers 
                  qualified booking windows immediately after submission.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">03</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">Full Ecosystem Sync</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  All data is injected into your dispatch or CRM software, 
                  notifying your field crew and updating the sales pipeline.
                </p>
              </div>
           </div>
        </div>
      </section>

      {/* ── CTA Block ── */}
      <section className="relative py-32 px-6 text-center">
         <div className="flex flex-col items-center gap-10">
            <h2 className="font-serif text-5xl md:text-7xl text-[#EDEDEB] tracking-tighter leading-none">
              Ready to <span className="italic text-[#EDEDEB]/30">Automate?</span>
            </h2>
            <Link 
              href="/#contact"
              className="px-10 py-5 bg-[#2563EB] text-white font-mono text-[11px] uppercase tracking-[0.4em] font-black hover:bg-[#8A10E6] transition-all duration-500 shadow-[0_0_30px_rgba(37, 99, 235,0.3)]"
            >
              Start Your Blueprint
            </Link>
         </div>
      </section>

      {/* ── Background Subtle Details ── */}
      <div className="absolute top-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-px h-64 bg-gradient-to-b from-transparent via-white/5 to-transparent" />

    </main>
  );
}
