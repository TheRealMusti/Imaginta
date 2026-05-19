import type { Metadata } from "next";
import Link from "next/link";
import { Scheduler } from "@/components/ui/Scheduler";

export const metadata: Metadata = {
  title: "Book a Call — Imaginta",
  description:
    "Schedule a free 30-minute conversation with the Imaginta studio. Grab our special launch deal and free Business Pack gift after we chat.",
};

export default function BookingPage() {
  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 md:py-24 overflow-hidden"
      style={{ background: "var(--color-void)" }}
    >
      {/* ── Magnetic radial glow area behind the container ── */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div 
          className="w-[1000px] h-[1000px] rounded-full blur-[180px] opacity-[0.04]"
          style={{ 
            background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)"
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[920px] mx-auto space-y-8">
        {/* Page Editorial Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span
            className="block text-[10px] uppercase tracking-[0.25em] font-bold"
            style={{ color: "var(--color-accent)" }}
          >
            Special Launch Deal
          </span>

          <h1
            className="font-serif text-4xl md:text-5xl tracking-tight leading-[1.1] text-white"
          >
            Claim Your Spot.
          </h1>

          <p
            className="text-sm md:text-base leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Let&rsquo;s hop on a quick video call and map out how we can benefit your business. No sales pitch, no commitment — just helpful, honest ideas.
          </p>
        </div>

        {/* The Scheduler dashboard */}
        <Scheduler />

        {/* Reassurance line */}
        <div className="text-center pt-2 select-text">
          <p
            className="text-[10px] md:text-xs tracking-wider"
            style={{ color: "var(--color-text-metadata)" }}
          >
            We reply within 2 hours &middot; Mon&ndash;Fri 9:00&ndash;18:00 CET &middot; Or email us at hello@imaginta.com
          </p>
        </div>
      </div>
    </main>
  );
}
