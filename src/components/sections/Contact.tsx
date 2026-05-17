"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, ArrowRight } from "lucide-react";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeIn = (delay: number) => ({
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: SILKY_EASE, delay },
  },
});

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", goals: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section 
      id="contact"
      className="relative w-full h-auto lg:h-[86vh] bg-[#09090B] flex items-center overflow-hidden py-24 lg:py-0 selection:bg-[#7A00D6]/40 selection:text-white"
    >
      {/* ── Background Atmosphere ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#7A00D6]/[0.05] blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32 items-center">
          
          {/* ── Left: The Invitation ── */}
          <div className="lg:col-span-5 space-y-12 lg:space-y-20">
            <div className="space-y-6 lg:space-y-8">
              <motion.h2 
                variants={fadeIn(0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="font-serif text-7xl md:text-8xl lg:text-9xl text-[#EDEDEB] leading-[0.95] tracking-tighter"
              >
                Let's Scale <br />
                <span className="italic text-[#7A00D6]/20">Together.</span>
              </motion.h2>

              <motion.p 
                variants={fadeIn(0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="max-w-md font-sans text-lg lg:text-xl text-[color:var(--color-text-tertiary)] leading-relaxed font-light"
              >
                We handle the digital architecture. You lead the industry. 
                Your next phase of growth begins with a single conversation.
              </motion.p>
            </div>

            <motion.div 
              variants={fadeIn(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-4 group/mail"
            >
              <a href="mailto:hello@imaginta.com" className="group/mail relative inline-block font-serif text-2xl lg:text-3xl text-[color:var(--color-text-secondary)] italic hover:text-[color:var(--color-text-primary)] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] w-fit">
                hello@imaginta.com
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--color-accent)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/mail:w-full" />
              </a>
            </motion.div>
          </div>

          {/* ── Right: The Minimalist Form ── */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: SILKY_EASE }}
                  onSubmit={handleSubmit}
                  className="space-y-12 lg:space-y-16"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    <div className="group space-y-4">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-tertiary)] group-focus-within:text-[#7A00D6] transition-colors">
                        Your Name
                      </label>
                      <div className="relative">
                        <input 
                          required
                          type="text" 
                          placeholder="Name" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-transparent border-b border-white/[0.08] py-4 text-xl text-[#EDEDEB] placeholder:text-white/5 focus:outline-none focus:border-[#7A00D6] transition-all duration-500 font-light"
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-px bg-[#7A00D6] shadow-[0_0_15px_#7A00D6] group-focus-within:w-full transition-all duration-700" />
                      </div>
                    </div>
                    <div className="group space-y-4">
                      <label className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-tertiary)] group-focus-within:text-[#7A00D6] transition-colors">
                        Email Address
                      </label>
                      <div className="relative">
                        <input 
                          required
                          type="email" 
                          placeholder="Email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-transparent border-b border-white/[0.08] py-4 text-xl text-[#EDEDEB] placeholder:text-white/5 focus:outline-none focus:border-[#7A00D6] transition-all duration-500 font-light"
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-px bg-[#7A00D6] shadow-[0_0_15px_#7A00D6] group-focus-within:w-full transition-all duration-700" />
                      </div>
                    </div>
                  </div>

                  <div className="group space-y-4">
                    <label className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-tertiary)] group-focus-within:text-[#7A00D6] transition-colors">
                      Primary Goals
                    </label>
                    <div className="relative">
                      <textarea 
                        required
                        placeholder="How can we help you dominate your market?"
                        value={formData.goals}
                        onChange={(e) => setFormData({...formData, goals: e.target.value})}
                        className="w-full bg-transparent border-b border-white/[0.08] py-4 text-xl text-[#EDEDEB] placeholder:text-white/10 focus:outline-none focus:border-[#7A00D6] transition-all duration-500 font-light resize-none h-32"
                      />
                      <div className="absolute bottom-0 left-0 w-0 h-px bg-[#7A00D6] shadow-[0_0_15px_#7A00D6] group-focus-within:w-full transition-all duration-700" />
                    </div>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    className="group/btn w-full py-8 lg:py-10 relative overflow-hidden flex items-center justify-center gap-6 bg-transparent border border-[color:var(--color-border-accent-strong)] text-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-dim)] hover:text-[color:var(--color-text-primary)] hover:border-[color:var(--color-accent)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-50"
                    style={{ boxShadow: "var(--shadow-surface-bevel)" }}
                  >
                    <span className="absolute inset-0 -translate-x-full bg-[color:var(--color-accent-dim)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 pointer-events-none" />
                    <span className="relative z-10 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">
                      {isSubmitting ? "Transmitting" : "Start the Partnership"}
                    </span>
                    <ArrowRight className="relative z-10 w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-500" />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20 space-y-10"
                >
                  <div className="relative">
                    <CheckCircle className="w-24 h-24 text-[#7A00D6] opacity-20 blur-xl animate-pulse" />
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <CheckCircle className="w-16 h-16 text-[#7A00D6] shadow-[0_0_30px_#7A00D6]" />
                    </motion.div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-serif text-5xl text-[#EDEDEB] tracking-tight">Growth <span className="italic text-[#7A00D6]">Initiated.</span></h3>
                    <p className="text-[color:var(--color-text-tertiary)] font-light text-xl max-w-sm mx-auto leading-relaxed">
                      A partner will establish contact within 24 hours to begin your expansion.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="group/reset relative font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)] hover:text-[color:var(--color-accent)] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    Send another note
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
