import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section
      id="pricing"
      className="py-24 px-6"
      style={{ background: "#0F1219" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Gradient card container */}
        <div
          className="rounded-3xl p-12 md:p-16 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(108,99,255,0.12) 0%, rgba(0,212,255,0.06) 100%)",
            border: "1px solid rgba(108,99,255,0.2)",
            boxShadow: "0 0 80px rgba(108,99,255,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at top center, rgba(108,99,255,0.1) 0%, transparent 70%)",
            }}
          />

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #6C63FF, #9B59FF)",
                boxShadow: "0 0 32px rgba(108,99,255,0.5)",
              }}
            >
              <Sparkles className="w-7 h-7 text-white" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 relative z-10">
            Ready to Scale Your{" "}
            <span className="gradient-text">Content?</span>
          </h2>

          <p className="text-[#8B95A8] text-lg mb-10 max-w-xl mx-auto relative z-10">
            Join thousands of marketing teams using Luminescence AI to generate
            high-performing content in seconds.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link href="/projects">
              <button className="btn-neon flex items-center gap-2 px-10 py-4 rounded-xl text-base font-semibold">
                <span>Start for Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/pricing">
              <button className="btn-ghost-neon flex items-center gap-2 px-10 py-4 rounded-xl text-base">
                View Pricing
              </button>
            </Link>
          </div>

          {/* Bottom note */}
          <p className="text-[#8B95A8] text-sm mt-6 relative z-10">
            No credit card required · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
