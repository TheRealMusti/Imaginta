"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Bell, FileText, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PatientBookingBlog() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#EDEDEB] font-sans selection:bg-[#7A00D6]/30">
      
      {/* ── Navigation Bridge ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/#scenarios" 
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-6 py-3 rounded-full w-fit hover:border-[#7A00D6] transition-all duration-500"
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
            <span className="px-4 py-1.5 rounded-full border border-[#7A00D6]/30 bg-[#7A00D6]/5 text-[#7A00D6] font-mono text-[10px] uppercase tracking-widest font-bold">
              Practice Management
            </span>
            <span className="text-white/20 font-mono text-[10px] tracking-widest">MAY 2026</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-8xl tracking-tighter leading-none max-w-4xl">
            The Death of the <span className="italic text-white/30">Front-Desk</span> Bottleneck.
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed font-light">
            How modern medical practices are using simple, automated booking systems to 
            save hours of staff time and provide a better patient experience.
          </p>
        </motion.div>
      </header>

      {/* ── Featured Visual ── */}
      <section className="relative w-full px-6 md:px-12 lg:px-20 mb-32 max-w-[1400px] mx-auto">
        <div className="relative aspect-[21/9] rounded-sm overflow-hidden border border-white/[0.05]">
          <Image 
            src="/images/use-cases/medical-ops.png"
            alt="Simple Patient Booking System"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-60" />
        </div>
      </section>

      {/* ── Editorial Content ── */}
      <section className="relative px-6 md:px-12 lg:px-20 max-w-[900px] mx-auto mb-32">
        <div className="flex flex-col gap-12 text-lg text-white/70 leading-[1.8]">
          <p className="text-2xl text-white font-serif italic">
            "We were spending 40% of our day just answering phones and confirming appointments. 
            The system didn't just change our workflow; it changed how we care for people."
          </p>

          <p>
            In the modern medical landscape, friction is the enemy of care. Every minute a front-desk staff 
            member spends on the phone coordinating a calendar is a minute lost from attending to a 
            patient in the room. 
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-12">
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01]">
              <Calendar className="text-[#7A00D6]" size={32} />
              <h4 className="font-serif text-2xl text-white">Self-Serve Freedom</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Patients can see real-time availability and book their own slots without ever 
                picking up a phone.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01]">
              <Bell className="text-[#7A00D6]" size={32} />
              <h4 className="font-serif text-2xl text-white">Automated Memory</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                SMS and email reminders ensure no-show rates drop by up to 60%, 
                keeping your revenue stream stable.
              </p>
            </div>
          </div>

          <h3 className="font-serif text-4xl text-white tracking-tight mt-8">Beyond the Booking.</h3>
          <p>
            Our "Simple Patient Booking" solution doesn't stop at the calendar. It integrates digital 
            intake forms that patients fill out before they arrive. By the time they sit in your 
            waiting room, their data is already in your system.
          </p>

          <div className="flex items-center gap-8 p-10 border-l-2 border-[#7A00D6] bg-[#7A00D6]/5 my-12">
             <Heart className="text-[#7A00D6] shrink-0" size={40} />
             <div className="flex flex-col gap-2">
               <span className="font-mono text-[10px] uppercase tracking-widest text-[#7A00D6] font-bold">The Human Result</span>
               <p className="text-white text-xl leading-snug">
                 Staff report 70% less stress and more meaningful patient interactions 
                 within the first 30 days of implementation.
               </p>
             </div>
          </div>

          <p>
            The future of medicine isn't just about better machines—it's about better systems. 
            Systems that respect the patient's time and the provider's focus. 
          </p>
        </div>
      </section>

      {/* ── Solution CTA ── */}
      <section className="relative py-32 px-6 border-t border-white/[0.05]">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12 text-center">
           <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#7A00D6] font-bold">Solution Showcase</span>
              <h2 className="font-serif text-5xl md:text-7xl text-white tracking-tighter">
                Ready to <span className="italic text-white/30">Simplify</span> Your Practice?
              </h2>
           </div>
           
           <Link 
            href="/#contact"
            className="group flex items-center gap-6 px-12 py-6 bg-[#7A00D6] text-white font-mono text-[11px] uppercase tracking-[0.4em] font-black hover:bg-[#8A10E6] transition-all duration-500 shadow-[0_0_40px_rgba(122,0,214,0.4)]"
           >
             Start Your Transformation
             <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </section>

      {/* ── Footer Link ── */}
      <footer className="py-20 text-center border-t border-white/[0.03]">
        <Link href="/#scenarios" className="text-white/20 hover:text-[#7A00D6] transition-colors font-mono text-[10px] uppercase tracking-widest">
          View Other Case Studies
        </Link>
      </footer>

    </main>
  );
}
