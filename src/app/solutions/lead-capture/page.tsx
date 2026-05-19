"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Zap, Target, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SOLUTION_SPECS = [
  {
    title: "Instant response",
    description: "Every enquiry gets an immediate, personalised reply — day or night. First contact happens in seconds, not hours.",
    icon: <Zap className="text-[#2563EB]" size={20} />
  },
  {
    title: "Automatic booking",
    description: "Qualified leads can book a call or consultation directly from the confirmation — no back-and-forth, no phone tag.",
    icon: <Target className="text-[#2563EB]" size={20} />
  },
  {
    title: "Connected to your workflow",
    description: "Everything syncs to the tools you already use. Your team sees new leads in real time, without touching a spreadsheet.",
    icon: <BarChart3 className="text-[#2563EB]" size={20} />
  }
];

export default function LeadCapturePage() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#EDEDEB] overflow-x-hidden">
      
      {/* ── Fixed Navigation Overlay ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/"
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-6 py-3 rounded-full w-fit hover:border-[#2563EB] transition-all duration-500"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">&larr; Back to home</span>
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
                <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#2563EB] font-bold">Use case &middot; Lead generation</span>
              </div>
              <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.9] mb-8">
                Turning your website into your best <span className="italic text-[#EDEDEB]/30">salesperson.</span>
              </h1>
              <p className="font-sans text-lg md:text-xl text-[#EDEDEB]/60 max-w-2xl leading-relaxed">
                Most business websites collect enquiries. The best ones qualify, respond to, and book the right customers automatically.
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
                 The problem with <span className="italic text-[#EDEDEB]/30">waiting.</span>
               </h2>
               <p className="font-sans text-text-muted/80 leading-relaxed">
                 When a potential customer fills in your contact form and waits hours for a reply, they have already moved on to the next result. Speed matters more than most businesses realise.
               </p>
            </div>
            
            <div className="flex flex-col gap-6 bg-white/[0.02] p-8 rounded-sm border border-white/[0.05]">
               <h3 className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#2563EB] font-black">Common pain points:</h3>
               <ul className="flex flex-col gap-4">
                 {["Missed enquiries after business hours", "Leads waiting too long for a response", "Manual follow-up taking time away from real work", "No visibility into which leads are most valuable"].map((item) => (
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
                 <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">Result</span>
                 <h4 className="font-serif text-5xl text-white italic tracking-tighter">94%</h4>
                 <p className="text-white/80 text-sm">faster first response compared to manual follow-up.</p>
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
             <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#2563EB] mb-4 font-bold">How we build it</span>
             <h2 className="font-serif text-4xl md:text-6xl text-[#EDEDEB] tracking-tighter">
               How We <span className="italic text-[#EDEDEB]/30">Build It.</span>
             </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
              {/* Step 1 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">01</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">We understand your customer journey</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  We map out how potential customers find you, what they need to know, and where they drop off — so we can fix the gaps.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">02</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">We build the capture and qualification layer</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  Smart forms that respond instantly, qualify automatically, and let the right leads book directly into your calendar.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col gap-6 relative">
                <span className="font-serif text-7xl text-white/5 absolute -top-10 -left-6">03</span>
                <h4 className="font-serif text-2xl text-[#EDEDEB]">We connect it to your existing tools</h4>
                <p className="text-sm text-text-muted/60 leading-relaxed">
                  Everything syncs with your CRM, email, and team notifications — so your workflow stays exactly the way you like it.
                </p>
              </div>
           </div>
        </div>
      </section>

      {/* ── CTA Block ── */}
      <section className="relative py-32 px-6 text-center">
         <div className="flex flex-col items-center gap-10">
            <h2 className="font-serif text-5xl md:text-7xl text-[#EDEDEB] tracking-tighter leading-none">
              Ready to make your website <span className="italic text-[#EDEDEB]/30">work harder?</span>
            </h2>
            <Link
              href="/#contact"
              className="px-10 py-5 bg-[#2563EB] text-white font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#8A10E6] transition-all duration-500 rounded-full"
            >
              Start a conversation
            </Link>
         </div>
      </section>

      {/* ── Background Subtle Details ── */}
      <div className="absolute top-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-px h-64 bg-gradient-to-b from-transparent via-white/5 to-transparent" />

    </main>
  );
}
