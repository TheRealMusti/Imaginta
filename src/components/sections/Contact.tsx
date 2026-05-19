"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.0, ease: SILKY_EASE, delay },
  },
});

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    vision: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Silent elegant delay
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section 
      id="contact"
      data-atmosphere="contact"
      className="relative w-full h-auto lg:min-h-[86vh] bg-[var(--color-void)] flex items-center overflow-hidden py-32 lg:py-24 selection:bg-white/10 selection:text-white"
    >
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* ── Left Column: Typography & Intent (Scaled Up) ── */}
          <div className="lg:col-span-5 space-y-12 lg:space-y-16">
            <div className="space-y-6 lg:space-y-8">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.8 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent)]"
              >
                Get in touch
              </motion.div>

              <motion.h2 
                variants={fadeIn(0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="font-serif text-6xl md:text-8xl lg:text-[6.5rem] text-[#EDEDEB] leading-[0.95] tracking-tighter font-light"
              >
                Let&rsquo;s talk about <br />
                <span className="italic font-normal text-[#EDEDEB]/30">your project.</span>
              </motion.h2>

              <motion.p 
                variants={fadeIn(0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="max-w-lg font-sans text-xl lg:text-2xl text-[#EDEDEB]/60 leading-relaxed font-light"
              >
                Tell us about your business and what you are trying to achieve. We will reply within two hours during Brussels business hours — with a straight answer, not a sales pitch.
              </motion.p>
            </div>

            <motion.div 
              variants={fadeIn(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-[#EDEDEB]/40 block">
                Or reach us directly
              </span>
              <a 
                href="mailto:hello@imaginta.com" 
                className="group relative inline-block font-serif text-3xl lg:text-4xl text-[var(--color-accent)] hover:text-white italic transition-all duration-500 w-fit"
              >
                hello@imaginta.com
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/40 transition-[width] duration-500 ease-[var(--ease-smooth)] group-hover:w-full" />
              </a>
            </motion.div>
          </div>

          {/* ── Right Column: Elegant Minimal Form (Scaled Up) ── */}
          <div className="lg:col-span-7 w-full lg:pl-12">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: SILKY_EASE }}
                  onSubmit={handleSubmit}
                  className="space-y-12 w-full"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    
                    {/* Input Field: Name */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Your Name
                      </label>
                      <input 
                        required
                        type="text" 
                        placeholder="Your name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white placeholder:text-white/20 focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light"
                      />
                    </div>

                    {/* Input Field: Email */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Email Address
                      </label>
                      <input 
                        required
                        type="email" 
                        placeholder="Your email address" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white placeholder:text-white/20 focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light"
                      />
                    </div>

                    {/* Input Field: Company */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Company / Brand Name
                      </label>
                      <input 
                        required
                        type="text" 
                        placeholder="Business name (optional)" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white placeholder:text-white/20 focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light"
                      />
                    </div>

                    {/* Input Field: Service */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Primary Service Required
                      </label>
                      <div className="relative">
                        <select 
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white/50 focus:text-white focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light appearance-none cursor-pointer pr-8"
                          style={{ color: formData.service ? "white" : "rgba(255,255,255,0.25)" }}
                        >
                          <option value="" disabled className="bg-[#09090B] text-white/30">Select service...</option>
                          <option value="Brand identity" className="bg-[#09090B] text-white">Brand identity — logo, colours, visual system</option>
                          <option value="Website" className="bg-[#09090B] text-white">Website — design and development</option>
                          <option value="Product design" className="bg-[#09090B] text-white">Product design — app or platform</option>
                          <option value="AI tools" className="bg-[#09090B] text-white">AI tools — automation and smart workflows</option>
                          <option value="Full package" className="bg-[#09090B] text-white">Full package — brand, website, and more</option>
                          <option value="Not sure yet" className="bg-[#09090B] text-white">Not sure yet — let&rsquo;s figure it out together</option>
                        </select>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                      </div>
                    </div>

                    {/* Input Field: Budget */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Estimated Budget Range
                      </label>
                      <div className="relative">
                        <select 
                          required
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white/50 focus:text-white focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light appearance-none cursor-pointer pr-8"
                          style={{ color: formData.budget ? "white" : "rgba(255,255,255,0.25)" }}
                        >
                          <option value="" disabled className="bg-[#09090B] text-white/30">Select budget range...</option>
                          <option value="Under €10,000" className="bg-[#09090B] text-white">Under &euro;10,000</option>
                          <option value="€10,000 – €25,000" className="bg-[#09090B] text-white">&euro;10,000 &ndash; &euro;25,000</option>
                          <option value="€25,000 – €50,000" className="bg-[#09090B] text-white">&euro;25,000 &ndash; &euro;50,000</option>
                          <option value="€50,000+" className="bg-[#09090B] text-white">&euro;50,000+</option>
                          <option value="Let's discuss" className="bg-[#09090B] text-white">Let&rsquo;s discuss</option>
                        </select>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                      </div>
                    </div>

                    {/* Input Field: Timeline */}
                    <div className="space-y-3 relative group">
                      <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                        Target Timeline
                      </label>
                      <div className="relative">
                        <select 
                          required
                          value={formData.timeline}
                          onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white/50 focus:text-white focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light appearance-none cursor-pointer pr-8"
                          style={{ color: formData.timeline ? "white" : "rgba(255,255,255,0.25)" }}
                        >
                          <option value="" disabled className="bg-[#09090B] text-white/30">Select timeline...</option>
                          <option value="ASAP" className="bg-[#09090B] text-white">As soon as possible</option>
                          <option value="1-3 Months" className="bg-[#09090B] text-white">Within 1&ndash;3 months</option>
                          <option value="3-6 Months" className="bg-[#09090B] text-white">Within 3&ndash;6 months</option>
                          <option value="Still planning" className="bg-[#09090B] text-white">Still planning — no rush</option>
                        </select>
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 group-hover:text-white/40 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Input Field: Vision */}
                  <div className="space-y-3 relative group">
                    <label className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#EDEDEB]/40 group-focus-within:text-[var(--color-accent)] transition-colors duration-500">
                      Project Vision & Requirements
                    </label>
                    <textarea 
                      required
                      placeholder="Tell us about your business, what you are building, and the challenge you want to solve."
                      value={formData.vision}
                      onChange={(e) => setFormData({...formData, vision: e.target.value})}
                      className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-4 text-xl text-white placeholder:text-white/20 focus:outline-none focus-visible:outline-none transition-colors duration-700 font-light resize-none h-32"
                    />
                  </div>

                  {/* Reassurance line */}
                  <p className="font-sans text-xs text-[#EDEDEB]/30 tracking-wide">
                    We reply within 2 hours &middot; Mon&ndash;Fri 9:00&ndash;18:00 Brussels time &middot; No commitment required
                  </p>

                  {/* Enhanced Interactive Premium Button */}
                  <motion.button
                    disabled={isSubmitting}
                    whileHover={{ 
                      scale: 1.01,
                      borderColor: "var(--color-accent)",
                      backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)",
                      boxShadow: "inset 0 0 20px color-mix(in srgb, var(--color-accent) 20%, transparent), 0 5px 25px color-mix(in srgb, var(--color-accent) 8%, transparent)"
                    }}
                    transition={{ duration: 0.8, ease: SILKY_EASE }}
                    className="group relative w-full py-5.5 rounded-full border font-sans text-xs font-bold uppercase tracking-[0.25em] text-white disabled:opacity-50 flex items-center justify-center gap-3 overflow-hidden cursor-pointer select-none"
                    style={{
                      borderColor: "color-mix(in srgb, var(--color-accent) 30%, transparent)",
                      backgroundColor: "color-mix(in srgb, var(--color-accent) 4%, transparent)",
                    }}
                  >
                    <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500 text-[var(--color-accent)]" />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start justify-center py-16 space-y-8 w-full"
                >
                  <div className="space-y-4">
                    <h3 className="font-serif text-5xl text-[#EDEDEB] tracking-tight font-light">
                      Thank <span className="italic">you.</span>
                    </h3>
                    <p className="text-[#EDEDEB]/50 font-light text-lg max-w-md leading-relaxed">
                      We have received your message. We will reply within two hours during Brussels business hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#EDEDEB]/40 hover:text-white transition-colors duration-500 border-b border-white/10 hover:border-white pb-1"
                  >
                    Send another message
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
