"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef } from "react";

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      radius: number; opacity: number; color: string;
    }[] = [];

    const colors = ["rgba(108,99,255,", "rgba(0,212,255,", "rgba(155,89,255,"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(108,99,255,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: "linear-gradient(180deg, #0B0E14 0%, #0F1219 100%)" }}
    >
      {/* Animated particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.8 }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none animate-orb"
        style={{
          background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.09) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "orb-drift 16s ease-in-out infinite reverse",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pill badge */}
        <div className="flex justify-center mb-8">
          <span className="pill-badge">
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: "#6C63FF", boxShadow: "0 0 6px #6C63FF" }}
            />
            AI-Powered Marketing Platform
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-fade-up"
          style={{ letterSpacing: "-0.02em" }}
        >
          <span className="text-white">Generate Marketing</span>
          <br />
          <span className="gradient-text">Assets with AI</span>
          <br />
          <span className="text-white">in Seconds</span>
        </h1>

        {/* Subheading */}
        <p
          className="text-lg md:text-xl text-[#8B95A8] mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ animationDelay: "0.1s" }}
        >
          Upload your text, audio and video content and watch AI transform it
          into ready-to-post social media publications — tailored to your brand.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/projects">
            <button className="btn-neon flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold">
              <span>Start Generating Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <button className="btn-ghost-neon flex items-center gap-2 px-8 py-4 rounded-xl text-base">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </div>

        {/* Social proof */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#8B95A8]">
          {["2,400+ marketing teams", "10M+ assets generated", "4.9★ rating"].map(
            (stat) => (
              <div key={stat} className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#6C63FF" }}
                />
                <span>{stat}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #0B0E14)",
        }}
      />
    </section>
  );
};

export default Hero;
