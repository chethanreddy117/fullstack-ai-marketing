"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { Upload, Brain, SlidersHorizontal, Rocket } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Media",
    description:
      "Upload your text, audio, or video content. We support all major file formats with secure encrypted transfer.",
    color: "#6C63FF",
    glow: "rgba(108,99,255,0.3)",
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Summarize",
    description:
      "Our AI automatically generates a concise summary, capturing key themes, tone, and brand voice from your content.",
    color: "#00D4FF",
    glow: "rgba(0,212,255,0.3)",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Configure Prompts",
    description:
      "Add custom prompts to tailor the AI output exactly to your brand guidelines and target audience.",
    color: "#9B59FF",
    glow: "rgba(155,89,255,0.3)",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Generate & Publish",
    description:
      "Generate ready-to-post assets for every major social media platform in seconds. Export and publish instantly.",
    color: "#FF6B9D",
    glow: "rgba(255,107,157,0.3)",
  },
];

const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const { top, height } = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const stepHeight = height / STEPS.length;
    const screenMiddle = windowHeight / 2;
    const newActiveStep = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.floor((screenMiddle - top) / stepHeight))
    );
    setActiveStep(newActiveStep);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-24 px-6"
      style={{ background: "#0B0E14" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="pill-badge mb-4 inline-flex">How It Works</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            From Upload to{" "}
            <span className="gradient-text">Published</span>
          </h2>
          <p className="text-[#8B95A8] text-lg max-w-xl mx-auto">
            Four simple steps to transform your raw content into polished,
            platform-ready marketing assets.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-10 left-0 right-0 h-px hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(108,99,255,0.2), rgba(108,99,255,0.5), rgba(108,99,255,0.2), transparent)",
            }}
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index <= activeStep;
            return (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step circle */}
                <div
                  className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center mb-5 transition-all duration-500"
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${step.glow}, rgba(255,255,255,0.05))`
                      : "rgba(255,255,255,0.03)",
                    border: isActive
                      ? `1px solid ${step.color}55`
                      : "1px solid rgba(255,255,255,0.07)",
                    boxShadow: isActive ? `0 0 28px ${step.glow}` : "none",
                  }}
                >
                  <Icon
                    className="w-8 h-8 transition-colors duration-500"
                    style={{ color: isActive ? step.color : "#4A5568" }}
                  />
                </div>

                {/* Step number */}
                <span
                  className="text-xs font-bold tracking-widest mb-1 transition-colors duration-500"
                  style={{ color: isActive ? step.color : "#4A5568" }}
                >
                  STEP {step.number}
                </span>

                {/* Title */}
                <h3
                  className="text-lg font-semibold mb-2 transition-colors duration-500"
                  style={{ color: isActive ? "#F0F2F8" : "#4A5568" }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed transition-colors duration-500"
                  style={{ color: isActive ? "#8B95A8" : "#3A3F4A" }}
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
