"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Box, Star, LayoutTemplate, Sparkles, X, ArrowRight } from "lucide-react";

export default function SubscriptionMessage() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10 p-4 sm:p-6 md:p-8"
      style={{ background: "rgba(11,14,20,0.75)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-sm rounded-3xl p-6 relative overflow-hidden"
        style={{
          background: "#1A1D23",
          border: "1px solid rgba(108,99,255,0.25)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(108,99,255,0.1)",
        }}
      >
        {/* Glow orb */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-20 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(108,99,255,0.2) 0%, transparent 70%)",
            filter: "blur(12px)",
          }}
        />

        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-lg transition-all duration-200 z-20"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <X className="w-4 h-4 text-[#8B95A8]" />
        </button>

        {/* Header */}
        <div className="text-center mb-5 relative z-10">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, #6C63FF, #9B59FF)",
              boxShadow: "0 0 24px rgba(108,99,255,0.45)",
            }}
          >
            <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">
            Unlock Premium Features
          </h2>
          <p className="text-sm text-[#8B95A8]">
            Elevate your projects with our AI-powered platform.
          </p>
        </div>

        {/* Features list */}
        <ul className="space-y-2 mb-5 relative z-10">
          {[
            { icon: Star, text: "Unlimited Projects", color: "#6C63FF" },
            { icon: LayoutTemplate, text: "Unlimited Templates", color: "#00D4FF" },
            { icon: Box, text: "Unlimited Storage", color: "#9B59FF" },
          ].map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${feature.color}20`,
                  border: `1px solid ${feature.color}40`,
                }}
              >
                <feature.icon className="w-3.5 h-3.5" style={{ color: feature.color }} />
              </div>
              <span className="text-sm font-medium text-[#E2E8F0]">
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link href="/settings" className="block relative z-10">
          <button className="btn-neon w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
            <span>Subscribe Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>

        <p className="text-[11px] text-[#8B95A8] text-center mt-3 relative z-10">
          30-day money-back guarantee. No long-term commitments.
        </p>
      </div>
    </div>
  );
}
