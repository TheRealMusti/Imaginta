"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, RefreshCw, Truck, Store, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function OnlineSellingBlog() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#EDEDEB] font-sans selection:bg-[#2563EB]/30">
      
      {/* ── Navigation Bridge ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/#scenarios" 
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-6 py-3 rounded-full w-fit hover:border-[#2563EB] transition-all duration-500"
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
              Local Commerce
            </span>
            <span className="text-white/20 font-mono text-[10px] tracking-widest">MAY 2026</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-8xl tracking-tighter leading-none max-w-4xl">
            Bridging the <span className="italic text-white/30">Local Gap.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed font-light">
            How small shops are beating the giants by combining their local 
            presence with lightning-fast, unified online storefronts.
          </p>
        </motion.div>
      </header>

      {/* ── Featured Visual ── */}
      <section className="relative w-full px-6 md:px-12 lg:px-20 mb-32 max-w-[1400px] mx-auto">
        <div className="relative aspect-[21/9] rounded-sm overflow-hidden border border-white/[0.05]">
          <Image 
            src="/images/use-cases/retail-sync.png"
            alt="Unified Commerce System"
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
            "We were terrified of going online. We thought it would be a separate business to manage. 
            Now, it's just one business, synced perfectly across the board."
          </p>

          <p>
            For a local business, "going online" used to mean a headache of manual inventory management. 
            Sell a shirt in the shop, forget to update the website, and you have an unhappy customer 10 minutes later. 
            Unified commerce fixes this forever.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-12">
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01]">
              <RefreshCw className="text-[#2563EB]" size={32} />
              <h4 className="font-serif text-2xl text-white">One Single Truth</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                Your POS and your website become one. Sell in person or sell online—the inventory 
                updates instantly, everywhere.
              </p>
            </div>
            <div className="flex flex-col gap-4 p-8 border border-white/[0.05] bg-white/[0.01]">
              <Store className="text-[#2563EB]" size={32} />
              <h4 className="font-serif text-2xl text-white">The BOPIS Advantage</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                "Buy Online, Pick Up In-Store" is the secret weapon of local retail. Give customers 
                the speed of online with the convenience of local pickup.
              </p>
            </div>
          </div>

          <h3 className="font-serif text-4xl text-white tracking-tight mt-8">The Speed of Trust.</h3>
          <p>
            Customers want to support local, but they don't want to work for it. They want a website that loads 
            instantly, checkout that takes two clicks, and the certainty that what they see is in stock. 
            We build that trust through technical precision.
          </p>

          <div className="flex items-center gap-8 p-10 border-l-2 border-[#2563EB] bg-[#2563EB]/5 my-12">
             <Truck className="text-[#2563EB] shrink-0" size={40} />
             <div className="flex flex-col gap-2">
               <span className="font-mono text-[10px] uppercase tracking-widest text-[#2563EB] font-bold">The Logistics Result</span>
               <p className="text-white text-xl leading-snug">
                 Integrated stores see a 35% increase in repeat local customers who prefer 
                 the convenience of digital browsing paired with physical fulfillment.
               </p>
             </div>
          </div>

          <p>
            The barrier to entry for professional commerce has collapsed. You don't need a massive team; 
            you just need a unified system that handles the heavy lifting for you.
          </p>
        </div>
      </section>

      {/* ── Solution CTA ── */}
      <section className="relative py-32 px-6 border-t border-white/[0.05]">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-12 text-center">
           <div className="flex flex-col gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#2563EB] font-bold">Solution Showcase</span>
              <h2 className="font-serif text-5xl md:text-7xl text-white tracking-tighter">
                Ready to <span className="italic text-white/30">Grow</span> Your Shop?
              </h2>
           </div>
           
           <Link 
            href="/#contact"
            className="group flex items-center gap-6 px-12 py-6 bg-[#2563EB] text-white font-mono text-[11px] uppercase tracking-[0.4em] font-black hover:bg-[#8A10E6] transition-all duration-500 shadow-[0_0_40px_rgba(37, 99, 235,0.4)]"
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
