"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  opacity: number;
  maxOpacity: number;
  fadeSpeed: number;
  fadingIn: boolean;
}

export const AmbientCurrent = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const maxParticles = 45; // Microscopic sparse spacing for negative space

    const COBALT = "hsl(225, 85%, 60%)";
    const WHITE = "rgba(255, 255, 255, 1)";

    const createParticle = (yPos?: number): Particle => {
      const isCobalt = Math.random() > 0.45;
      const maxOpacity = Math.random() * 0.20 + 0.05; // Tight clamp between 5% and 25%

      return {
        x: Math.random() * w,
        y: yPos !== undefined ? yPos : Math.random() * h,
        r: Math.random() * 1.5 + 0.5, // Tiny 0.5px to 2.0px radius
        vx: (Math.random() * 0.12 - 0.04), // Subtle diagonal drift
        vy: -(Math.random() * 0.22 + 0.08), // Slow, silent upward float
        color: isCobalt ? COBALT : WHITE,
        opacity: 0, // Fade-in to avoid popping
        maxOpacity,
        fadeSpeed: Math.random() * 0.004 + 0.002,
        fadingIn: true,
      };
    };

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle());
    }

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);

    // Performance Safe: Pause animation when canvas is not visible in viewport
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const animate = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fill();

          // Smooth fade-in sequence
          if (p.fadingIn) {
            p.opacity += p.fadeSpeed;
            if (p.opacity >= p.maxOpacity) {
              p.opacity = p.maxOpacity;
              p.fadingIn = false;
            }
          }

          // Physics movement
          p.x += p.vx;
          p.y += p.vy;

          // Recycle particles drifting out of bounds
          if (p.y < -5) {
            particles[i] = createParticle(h + 5);
          }
          if (p.x < -5) p.x = w + 5;
          if (p.x > w + 5) p.x = -5;
        }

        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[-1]"
    />
  );
};
