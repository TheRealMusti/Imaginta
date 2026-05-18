"use client";

import React, { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Video, Calendar as CalendarIcon, Check, Download, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const WEEKDAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const TIME_SLOTS = [
  "09:30 AM EST",
  "11:00 AM EST",
  "01:30 PM EST",
  "03:00 PM EST",
  "04:30 PM EST"
];

interface TrackDetails {
  title: string;
  duration: string;
  format: string;
  badge: string;
  desc: string;
  color: string;
}

const TRACKS_MAP: Record<string, TrackDetails> = {
  alignment: {
    title: "Introductory Consultation Call",
    duration: "15 Min",
    format: "Video Consultation",
    badge: "INITIAL ALIGNMENT",
    desc: "A brief alignment call to discuss your project requirements, review technical scope, and verify mutual suitability.",
    color: "#EDEDEB",
  },
  strategy: {
    title: "Growth & Systems Strategy Call",
    duration: "45 Min",
    format: "Video + Shared Screen",
    badge: "MOST POPULAR MEETING",
    desc: "A deep-dive consultation session auditing conversion funnels, custom payments infrastructure, and growth pipelines.",
    color: "var(--color-accent)", // Elite Cobalt Accent
  },
  architecture: {
    title: "Enterprise Architecture Call",
    duration: "60 Min",
    format: "Technical Deep-Dive",
    badge: "ENTERPRISE SPEC",
    desc: "An intensive architecture planning meeting covering high-security hosting, custom systems APIs, and SLA agreements.",
    color: "#8C5BD4", // Deep Violet
  },
};

const BookingContent = () => {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track") || "strategy";
  
  const [selectedTrack, setSelectedTrack] = useState(initialTrack);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", context: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeHoverTrack, setActiveHoverTrack] = useState<string | null>(null);

  // Sync state if track parameter changes
  useEffect(() => {
    const trackParam = searchParams.get("track");
    if (trackParam && TRACKS_MAP[trackParam]) {
      setSelectedTrack(trackParam);
    }
  }, [searchParams]);

  // Calendar Calculation Helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-11
  
  const totalDays = new Date(year, month + 1, 0).getDate();
  const startDayOfWeek = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
    setSelectedTime(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
    setSelectedTime(null);
  };

  const isDateSelectable = (dayNum: number) => {
    const checkDate = new Date(year, month, dayNum);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Future only
    if (checkDate < today) return false;
    
    // Weekdays only
    const dayOfWeek = checkDate.getDay();
    return dayOfWeek !== 0 && dayOfWeek !== 6;
  };

  const isToday = (dayNum: number) => {
    const today = new Date();
    return today.getDate() === dayNum && today.getMonth() === month && today.getFullYear() === year;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTime) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const currentTrackDetails = TRACKS_MAP[selectedTrack] || TRACKS_MAP.strategy;

  const formattedSelectedDate = selectedDay 
    ? new Date(year, month, selectedDay).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <main className="relative min-h-screen bg-[var(--color-void)] text-[#EDEDEB] font-sans py-36 px-6 md:px-12 lg:px-20 overflow-hidden selection:bg-white/10 selection:text-white">
      
      {/* ── Navigation Bridge ── */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 lg:px-20 pointer-events-none">
        <Link 
          href="/" 
          className="group pointer-events-auto flex items-center gap-4 bg-white/[0.01] backdrop-blur-md border border-white/[0.04] px-6 py-3.5 rounded-full w-fit hover:border-[var(--color-accent)]/55 transition-all duration-500 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-500 text-white/50 group-hover:text-white" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2.5em] text-white/60 group-hover:text-white">Return to Studio</span>
        </Link>
      </nav>

      {/* Decorative Canvas Dynamic Backlights */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <div 
          className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[130px] transition-all duration-1000" 
          style={{ backgroundImage: `radial-gradient(circle, var(--color-accent) 0%, transparent 70%)`, opacity: 0.12 }}
        />
        <div 
          className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[130px]" 
          style={{ backgroundImage: `radial-gradient(circle, rgba(140,91,212,0.06) 0%, transparent 70%)` }}
        />
      </div>

      <div className="relative z-10 max-w-[1500px] mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase">LIVE SCHEDULER ACTIVE</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl tracking-tighter leading-[1.05] font-light">
            Book your <span className="italic text-white/30 font-normal">consultation.</span>
          </h1>
          <p className="text-base text-[var(--color-text-secondary)] font-light leading-relaxed max-w-xl">
            Choose your track, select a date on the calendar, and pick an hour to secure a direct video strategy meeting with our principal partners.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div 
              key="booking-flow"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
            >
              
              {/* ── Left Block: Step 1 Track Selection & Step 2 Calendar (Col 7) ── */}
              <div className="lg:col-span-7 space-y-12">
                
                {/* 1. Track Selector */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase">
                      STEP 1 / SELECT CONSULTATION TRACK
                    </span>
                    {selectedTrack && (
                      <span className="text-[10px] font-mono text-[var(--color-accent)] font-semibold uppercase tracking-wider">
                        {currentTrackDetails.duration} Session
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(TRACKS_MAP).map(([key, details]) => {
                      const isActive = selectedTrack === key;
                      const isHovered = activeHoverTrack === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onMouseEnter={() => setActiveHoverTrack(key)}
                          onMouseLeave={() => setActiveHoverTrack(null)}
                          onClick={() => {
                            setSelectedTrack(key);
                            setSelectedDay(null);
                            setSelectedTime(null);
                          }}
                          className="text-left p-6 rounded-3xl bg-white/[0.006] border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative overflow-hidden group cursor-pointer"
                          style={{
                            borderColor: isActive 
                              ? details.color 
                              : isHovered 
                                ? "rgba(255, 255, 255, 0.12)" 
                                : "rgba(255, 255, 255, 0.03)",
                            boxShadow: isActive 
                              ? `inset 0 1px 0 0 rgba(255, 255, 255, 0.05), 0 10px 30px color-mix(in srgb, ${details.color} 8%, transparent)` 
                              : "none",
                            transform: isHovered ? "translateY(-2px)" : "translateY(0)"
                          }}
                        >
                          <span 
                            className="block font-mono text-[8px] font-bold tracking-[0.2em] mb-4 uppercase"
                            style={{ color: details.color }}
                          >
                            {details.badge}
                          </span>
                          <span className="block font-serif text-xl leading-snug text-white group-hover:text-white mb-2 font-light">
                            {details.title}
                          </span>
                          <span className="block text-[10px] font-mono text-white/30">
                            {details.duration} • {details.format}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Custom Interactive Calendar */}
                <div className="space-y-5">
                  <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase">
                    STEP 2 / SELECT AN AVAILABLE DATE
                  </span>

                  <div className="bg-white/[0.008] border border-white/[0.03] backdrop-blur-md rounded-3xl p-6 md:p-8 max-w-md shadow-2xl relative">
                    
                    {/* Month Navigation */}
                    <div className="flex items-center justify-between mb-8 border-b border-white/[0.03] pb-5">
                      <h4 className="font-serif text-2xl font-light">
                        {MONTH_NAMES[month]} <span className="text-white/20 font-sans text-lg ml-1 font-light">{year}</span>
                      </h4>
                      <div className="flex gap-2">
                        <button 
                          onClick={handlePrevMonth}
                          type="button"
                          className="w-9 h-9 rounded-full border border-white/10 hover:border-white flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer select-none"
                        >
                          &lt;
                        </button>
                        <button 
                          onClick={handleNextMonth}
                          type="button"
                          className="w-9 h-9 rounded-full border border-white/10 hover:border-white flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer select-none"
                        >
                          &gt;
                        </button>
                      </div>
                    </div>

                    {/* Weekday Titles */}
                    <div className="grid grid-cols-7 gap-2 text-center mb-6">
                      {WEEKDAY_NAMES.map((d) => (
                        <span key={d} className="font-mono text-[10px] font-bold tracking-[0.15em] text-white/20 uppercase select-none">
                          {d}
                        </span>
                      ))}
                    </div>

                    {/* Calendar Grid Days */}
                    <div className="grid grid-cols-7 gap-2.5">
                      {/* Leading empty blocks */}
                      {Array.from({ length: startDayOfWeek }).map((_, idx) => (
                        <div key={`empty-${idx}`} />
                      ))}

                      {/* Selectable & Unselectable days */}
                      {Array.from({ length: totalDays }).map((_, idx) => {
                        const dayNum = idx + 1;
                        const selectable = isDateSelectable(dayNum);
                        const isChosen = selectedDay === dayNum;
                        const checkToday = isToday(dayNum);
                        
                        return (
                          <button
                            key={`day-${dayNum}`}
                            onClick={() => {
                              if (selectable) {
                                setSelectedDay(dayNum);
                                setSelectedTime(null);
                              }
                            }}
                            disabled={!selectable}
                            type="button"
                            className="aspect-square rounded-full flex flex-col items-center justify-center text-xs font-mono transition-all duration-350 select-none relative cursor-pointer group"
                            style={{
                              backgroundColor: isChosen 
                                ? currentTrackDetails.color 
                                : "transparent",
                              color: isChosen 
                                ? "#09090B" 
                                : selectable 
                                  ? "rgba(255, 255, 255, 0.85)" 
                                  : "rgba(255, 255, 255, 0.08)",
                              fontWeight: isChosen ? "bold" : "normal",
                              border: selectable && !isChosen ? "1px solid rgba(255,255,255,0.04)" : "1px solid transparent",
                              cursor: selectable ? "pointer" : "default"
                            }}
                          >
                            <span>{dayNum}</span>
                            
                            {/* Today Dot Indicator */}
                            {checkToday && !isChosen && (
                              <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[var(--color-accent)]" />
                            )}
                            
                            {/* Subtly dynamic hover aura for weekday options */}
                            {selectable && !isChosen && (
                              <span className="absolute inset-0 rounded-full border border-white/0 group-hover:border-white/10 transition-all duration-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>

              {/* ── Right Block: Step 3 Time Slots & Step 4 Intake Detail Form (Col 5) ── */}
              <div className="lg:col-span-5 space-y-12 lg:pl-6 border-l border-white/[0.02]">
                
                <AnimatePresence mode="wait">
                  {!selectedDay ? (
                    <motion.div 
                      key="no-date"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-[450px] border border-dashed border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center text-center space-y-5 bg-white/[0.002]"
                    >
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/30">
                        <CalendarIcon className="w-5 h-5 stroke-[1.25]" />
                      </div>
                      <h4 className="font-serif text-xl font-light text-white/60">Choose a Calendar Date</h4>
                      <p className="font-sans text-xs text-white/30 font-light max-w-xs leading-relaxed">
                        Select a weekday in the active calendar grid to reveal available time slots and initiate direct booking pipelines.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="has-date"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5, ease: SILKY_EASE }}
                      className="space-y-10"
                    >
                      {/* Step 3: Select Hour */}
                      <div className="space-y-5">
                        <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase">
                          STEP 3 / SELECT STARTING HOUR
                        </span>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {TIME_SLOTS.map((time) => {
                            const isTimeSelected = selectedTime === time;
                            return (
                              <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                type="button"
                                className="py-4 px-5 rounded-2xl text-center font-mono text-xs transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer group select-none border"
                                style={{
                                  backgroundColor: isTimeSelected 
                                    ? currentTrackDetails.color 
                                    : "rgba(255, 255, 255, 0.005)",
                                  color: isTimeSelected ? "#09090B" : "rgba(255, 255, 255, 0.75)",
                                  borderColor: isTimeSelected 
                                    ? currentTrackDetails.color 
                                    : "rgba(255, 255, 255, 0.03)",
                                  fontWeight: isTimeSelected ? "bold" : "normal"
                                }}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Step 4: Intake Form */}
                      {selectedTime && (
                        <motion.form
                          onSubmit={handleSubmit}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-8 border-t border-white/[0.04] pt-8"
                        >
                          <span className="block font-mono text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase">
                            STEP 4 / PROVIDE INTAKE DETAILS
                          </span>

                          <div className="space-y-6">
                            
                            {/* Sticky Selected Slot Recap */}
                            <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.03] flex items-start gap-4 text-xs font-mono relative overflow-hidden">
                              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] absolute top-4 right-4 animate-ping" />
                              <CalendarIcon className="w-4.5 h-4.5 text-white/30 stroke-[1.25] shrink-0 mt-0.5" />
                              <div className="space-y-1">
                                <span className="block text-white/40 uppercase text-[8px] tracking-[0.15em]">Scheduled Slot</span>
                                <span className="block text-white/90 text-sm font-sans font-light">{formattedSelectedDate}</span>
                                <span className="block text-[var(--color-accent)] font-semibold">{selectedTime} ({currentTrackDetails.duration})</span>
                              </div>
                            </div>

                            {/* Name input */}
                            <div className="space-y-2 group">
                              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 group-focus-within:text-white transition-colors duration-500">
                                Your Full Name
                              </label>
                              <input 
                                required
                                type="text"
                                placeholder="Alex Carter"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-3 text-base text-white focus:outline-none transition-colors duration-500 font-light placeholder-white/20"
                              />
                            </div>

                            {/* Email input */}
                            <div className="space-y-2 group">
                              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 group-focus-within:text-white transition-colors duration-500">
                                Business Email
                              </label>
                              <input 
                                required
                                type="email"
                                placeholder="alex@enterprise.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-3 text-base text-white focus:outline-none transition-colors duration-500 font-light placeholder-white/20"
                              />
                            </div>

                            {/* Company input */}
                            <div className="space-y-2 group">
                              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 group-focus-within:text-white transition-colors duration-500">
                                Company / Brand
                              </label>
                              <input 
                                required
                                type="text"
                                placeholder="Carter Ventures"
                                value={formData.company}
                                onChange={(e) => setFormData({...formData, company: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-3 text-base text-white focus:outline-none transition-colors duration-500 font-light placeholder-white/20"
                              />
                            </div>

                            {/* Context input */}
                            <div className="space-y-2 group">
                              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 group-focus-within:text-white transition-colors duration-500">
                                How can we help?
                              </label>
                              <textarea
                                required
                                placeholder="Tell us briefly about your goals and what you would like to cover..."
                                value={formData.context}
                                onChange={(e) => setFormData({...formData, context: e.target.value})}
                                className="w-full bg-transparent border-b border-white/10 focus:border-[var(--color-accent)] py-3 text-base text-white focus:outline-none transition-colors duration-500 font-light h-20 resize-none placeholder-white/20"
                              />
                            </div>
                          </div>

                          {/* Submit button matching exact premium button specifications */}
                          <div className="pt-4">
                            <motion.button
                              disabled={isSubmitting}
                              type="submit"
                              whileHover={{ scale: 1.02 }}
                              animate={{
                                borderColor: isSubmitting 
                                  ? "rgba(255,255,255,0.1)" 
                                  : "color-mix(in srgb, var(--color-accent) 40%, transparent)",
                                backgroundColor: isSubmitting 
                                  ? "transparent" 
                                  : "color-mix(in srgb, var(--color-accent) 5%, transparent)",
                              }}
                              transition={{ duration: 0.8, ease: SILKY_EASE }}
                              className="w-full rounded-full py-5 px-10 text-center text-sm font-semibold text-white tracking-widest uppercase border cursor-pointer select-none font-sans flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                              <span>{isSubmitting ? "Locking Schedule..." : "Lock Consultation Slot"}</span>
                              <ArrowRight className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </motion.form>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </motion.div>
          ) : (
            /* ── Elite Success/Receipt Confirmation Dashboard ── */
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: SILKY_EASE }}
              className="max-w-2xl mx-auto bg-white/[0.005] border border-white/[0.03] backdrop-blur-md rounded-3xl p-8 md:p-12 text-center space-y-8 relative overflow-hidden shadow-2xl"
            >
              {/* Radial Backdrop Glow */}
              <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-30">
                <div className="w-[400px] h-[400px] rounded-full blur-[80px] bg-[var(--color-accent)]" />
              </div>

              <div className="relative z-10 space-y-6">
                
                {/* Checkmark animation container */}
                <div className="mx-auto w-20 h-20 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 flex items-center justify-center text-[var(--color-accent)] shadow-[0_0_50px_rgba(37,99,235,0.1)]">
                  <Check className="w-8 h-8 stroke-[2]" />
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-[9px] tracking-[0.3em] text-[var(--color-accent)] uppercase font-bold block">
                    BRIEFING LOCK SECURED
                  </span>
                  <h3 className="font-serif text-4xl md:text-5xl font-light text-white">
                    Consultation <span className="italic font-normal">Confirmed.</span>
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed font-light max-w-md mx-auto">
                    We have successfully synchronized calendars. An encrypted video consultation conference room link has been locked and sent to your email.
                  </p>
                </div>

                {/* Structured Dashboard Receipt details */}
                <div className="border-y border-white/[0.04] py-6 my-6 text-left font-mono text-xs space-y-4 max-w-md mx-auto">
                  <div className="flex justify-between items-center">
                    <span className="text-white/30 uppercase text-[9px] tracking-wider">Client Host</span>
                    <span className="text-white/90 font-sans font-light">{formData.name} ({formData.company})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/30 uppercase text-[9px] tracking-wider">Session track</span>
                    <span className="text-white/90 font-sans font-light text-right">{currentTrackDetails.title}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/30 uppercase text-[9px] tracking-wider">Scheduled date</span>
                    <span className="text-white/90 font-sans font-light">{formattedSelectedDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/30 uppercase text-[9px] tracking-wider">Starting hour</span>
                    <span className="text-white/90 font-sans font-light text-[var(--color-accent)]">{selectedTime} ({currentTrackDetails.duration})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/30 uppercase text-[9px] tracking-wider">Channel node</span>
                    <span className="text-[var(--color-accent)] font-semibold uppercase tracking-wider">Encrypted Link Sent</span>
                  </div>
                </div>

                {/* Sub-note */}
                <div className="flex items-center justify-center gap-2 text-white/30 font-sans text-[11px] font-light max-w-xs mx-auto pb-4">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Reschedule details included in email ticket.</span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center relative z-10">
                  <Link
                    href="/"
                    className="w-full sm:w-auto py-4 px-8 rounded-full border border-white/10 hover:border-white text-white font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer text-center select-none"
                  >
                    Return to Studio
                  </Link>
                  <button
                    onClick={() => alert("ICS calendar invite file download initiated successfully.")}
                    type="button"
                    className="w-full sm:w-auto py-4 px-8 rounded-full border border-[var(--color-accent)]/20 hover:border-[var(--color-accent)] bg-[var(--color-accent)]/10 hover:bg-transparent text-[var(--color-accent)] font-mono text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-500 cursor-pointer select-none"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Add to Calendar
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
};

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--color-void)] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-t border-[var(--color-accent)] animate-spin" />
        <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">Synchronizing Portal Node...</span>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}
